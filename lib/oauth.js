// Beat Studio OAuth 2.1 authorization server (stateless, signed tokens).
// Secrets live only in Vercel env vars. Never hardcode or log them.
import crypto from 'node:crypto';

export const OAUTH_SCOPE = 'mcp:tools';
export const DEFAULT_CLIENT_ID = 'beat-studio-gemini';
const GOOGLE_CONSUMER_REDIRECT = /^https:\/\/oauth-redirect\.googleusercontent\.com\/r\/user_bound_custom-mcp-[A-Za-z0-9._~-]+$/;
const GOOGLE_ENTERPRISE_REDIRECT = 'https://vertexaisearch.cloud.google.com/oauth-redirect';

export function publicOrigin(req) {
  if (process.env.BEAT_STUDIO_PUBLIC_ORIGIN) return process.env.BEAT_STUDIO_PUBLIC_ORIGIN.replace(/\/$/, '');
  const proto = String(req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim();
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || 'beat-studio-ruddy.vercel.app').split(',')[0].trim();
  return `${proto}://${host}`;
}
export function resourceUri(req) { return `${publicOrigin(req)}/mcp`; }
export function preregisteredClientId() { return process.env.BEAT_STUDIO_OAUTH_CLIENT_ID || DEFAULT_CLIENT_ID; }

function signingKey() {
  const explicit = process.env.BEAT_STUDIO_OAUTH_SIGNING_SECRET;
  if (explicit) return explicit;
  const material = [process.env.BEAT_STUDIO_MCP_TOKEN || '', process.env.BEAT_STUDIO_OAUTH_CLIENT_SECRET || ''].join('\n');
  if (!material.trim()) return null;
  return crypto.createHmac('sha256', material).update('beat-studio-oauth-signing-v1').digest();
}
function b64url(input) { return Buffer.from(input).toString('base64url'); }
function sign(data) {
  const key = signingKey(); if (!key) return null;
  return crypto.createHmac('sha256', key).update(data).digest('base64url');
}
export function issueToken(payload, ttlSeconds) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = b64url(JSON.stringify({ ...payload, iat: now, exp: now + ttlSeconds, jti: crypto.randomUUID() }));
  const sig = sign(`${header}.${body}`); if (!sig) return null;
  return `${header}.${body}.${sig}`;
}
export function verifyToken(token, expectedType) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.'); if (parts.length !== 3) return null;
  const expected = sign(`${parts[0]}.${parts[1]}`); if (!expected) return null;
  if (!safeEqual(parts[2], expected)) return null;
  let payload;
  try {
    const header = JSON.parse(Buffer.from(parts[0], 'base64url').toString('utf8'));
    if (header.alg !== 'HS256') return null;
    payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
  } catch { return null; }
  const now = Math.floor(Date.now() / 1000);
  if (!payload.exp || payload.exp <= now) return null;
  if (expectedType && payload.typ !== expectedType) return null;
  return payload;
}
export function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !a || !b) return false;
  const ha = crypto.createHash('sha256').update(a).digest();
  const hb = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}
export function ownerSecret() {
  return process.env.BEAT_STUDIO_OAUTH_OWNER_SECRET || process.env.BEAT_STUDIO_MCP_TOKEN || '';
}
export function oauthConfigured() { return Boolean(signingKey() && ownerSecret()); }
export function preregisteredConfigured() { return Boolean(process.env.BEAT_STUDIO_OAUTH_CLIENT_SECRET); }

function extraRedirects() {
  return String(process.env.BEAT_STUDIO_OAUTH_REDIRECT_URIS || '').split(',').map(s => s.trim()).filter(Boolean);
}
export function isAllowedPreregisteredRedirect(uri) {
  return uri === GOOGLE_ENTERPRISE_REDIRECT || GOOGLE_CONSUMER_REDIRECT.test(uri || '') || extraRedirects().includes(uri);
}
export function isValidRedirectUri(uri) {
  try {
    const u = new URL(uri);
    if (u.hash) return false;
    if (u.protocol === 'https:') return true;
    return u.protocol === 'http:' && ['localhost', '127.0.0.1', '::1'].includes(u.hostname);
  } catch { return false; }
}

// Dynamic client registration, stateless: the client_id is a signed payload
// carrying the registered redirect URIs and a hash of the client secret.
export function registerDynamicClient(body) {
  const redirectUris = Array.isArray(body?.redirect_uris) ? body.redirect_uris : [];
  if (!redirectUris.length || redirectUris.length > 10 || !redirectUris.every(isValidRedirectUri)) {
    return { error: 'invalid_redirect_uri', error_description: 'redirect_uris must contain 1-10 valid HTTPS (or localhost) URIs without fragments.' };
  }
  const grantTypes = Array.isArray(body?.grant_types) && body.grant_types.length ? body.grant_types : ['authorization_code', 'refresh_token'];
  if (!grantTypes.every(g => ['authorization_code', 'refresh_token'].includes(g)) || !grantTypes.includes('authorization_code')) {
    return { error: 'invalid_client_metadata', error_description: 'Only authorization_code and refresh_token grant types are supported.' };
  }
  const authMethod = body?.token_endpoint_auth_method || 'client_secret_post';
  if (!['client_secret_post', 'client_secret_basic'].includes(authMethod)) {
    return { error: 'invalid_client_metadata', error_description: 'token_endpoint_auth_method must be client_secret_post or client_secret_basic.' };
  }
  const clientSecret = 'bs_oauth_' + crypto.randomBytes(36).toString('base64url');
  const payload = {
    redirect_uris: redirectUris,
    grant_types: grantTypes,
    token_endpoint_auth_method: authMethod,
    client_name: String(body?.client_name || 'MCP client').slice(0, 120),
    secret_hash: crypto.createHash('sha256').update(clientSecret).digest('base64url'),
    iat: Math.floor(Date.now() / 1000)
  };
  const encoded = b64url(JSON.stringify(payload));
  const sig = sign(`dcr.${encoded}`); if (!sig) return { error: 'server_error', error_description: 'OAuth signing is not configured.' };
  return {
    client_id: `dcr.${encoded}.${sig}`,
    client_secret: clientSecret,
    client_id_issued_at: payload.iat,
    client_secret_expires_at: 0,
    redirect_uris: redirectUris,
    grant_types: grantTypes,
    response_types: ['code'],
    token_endpoint_auth_method: authMethod,
    client_name: payload.client_name
  };
}
export function dynamicClient(clientId) {
  if (!clientId || !clientId.startsWith('dcr.')) return null;
  const rest = clientId.slice(4); const dot = rest.lastIndexOf('.'); if (dot < 1) return null;
  const encoded = rest.slice(0, dot); const sig = rest.slice(dot + 1);
  const expected = sign(`dcr.${encoded}`); if (!expected || !safeEqual(sig, expected)) return null;
  try { return JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')); } catch { return null; }
}
export function resolveClient(clientId) {
  if (clientId === preregisteredClientId()) {
    return { kind: 'preregistered', client_id: clientId, client_name: 'Gemini / Beat Studio' };
  }
  const dyn = dynamicClient(clientId);
  if (dyn) return { kind: 'dynamic', client_id: clientId, ...dyn };
  return null;
}
export function clientAllowsRedirect(client, uri) {
  if (!client || !isValidRedirectUri(uri)) return false;
  if (client.kind === 'preregistered') return isAllowedPreregisteredRedirect(uri);
  return Array.isArray(client.redirect_uris) && client.redirect_uris.includes(uri);
}
export function verifyClientSecret(client, secret) {
  if (!client || !secret) return false;
  if (client.kind === 'preregistered') {
    return Boolean(process.env.BEAT_STUDIO_OAUTH_CLIENT_SECRET) && safeEqual(secret, process.env.BEAT_STUDIO_OAUTH_CLIENT_SECRET);
  }
  const hash = crypto.createHash('sha256').update(secret).digest('base64url');
  return safeEqual(hash, client.secret_hash || '');
}
export function normalizeScope(scope) {
  const requested = String(scope || '').split(/\s+/).filter(Boolean);
  const allowed = requested.filter(s => [OAUTH_SCOPE, 'offline_access'].includes(s));
  if (requested.length && allowed.length !== requested.length) return null;
  return allowed.includes(OAUTH_SCOPE) ? allowed.join(' ') : [OAUTH_SCOPE, ...allowed].join(' ');
}
export function validResource(req, resource) {
  if (!resource) return true;
  const canonical = resourceUri(req);
  return resource === canonical || resource === `${canonical}/`;
}
export function verifyAccessToken(req, token) {
  const payload = verifyToken(token, 'access_token');
  if (!payload) return null;
  if (payload.iss !== publicOrigin(req)) return null;
  if (payload.aud !== resourceUri(req)) return null;
  if (!String(payload.scope || '').split(/\s+/).includes(OAUTH_SCOPE)) return null;
  return payload;
}
export function pkceMatches(verifier, challenge) {
  if (!verifier || !challenge) return false;
  const computed = crypto.createHash('sha256').update(verifier).digest('base64url');
  return safeEqual(computed, challenge);
}
