// Beat Studio OAuth 2.1 endpoints for MCP clients such as Gemini web.
// Authorization code + PKCE S256, refresh tokens, dynamic client registration,
// and a preregistered confidential client for Gemini's manual ID/secret fields.
import {
  OAUTH_SCOPE, publicOrigin, resourceUri, preregisteredClientId, issueToken, verifyToken,
  safeEqual, ownerSecret, oauthConfigured, preregisteredConfigured, registerDynamicClient,
  resolveClient, clientAllowsRedirect, verifyClientSecret, normalizeScope, validResource, pkceMatches
} from '../lib/oauth.js';

function noStore(res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Pragma', 'no-cache');
}
function jsonError(res, status, error, description) {
  noStore(res);
  return res.status(status).json({ error, error_description: description });
}
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'object') return req.body;
  const raw = String(req.body);
  try { return JSON.parse(raw); } catch { return Object.fromEntries(new URLSearchParams(raw)); }
}
function queryOf(req) {
  try { return new URL(req.url, 'http://x').searchParams; } catch { return new URLSearchParams(); }
}
function routeOf(req) {
  const q = queryOf(req);
  if (q.get('route')) return q.get('route');
  const path = (() => { try { return new URL(req.url, 'http://x').pathname; } catch { return ''; } })();
  if (path.includes('oauth-protected-resource')) return 'protected-resource';
  if (path.includes('oauth-authorization-server') || path.includes('openid-configuration')) return 'authorization-server';
  if (path.endsWith('/authorize')) return 'authorize';
  if (path.endsWith('/token')) return 'token';
  if (path.endsWith('/register')) return 'register';
  return '';
}
function protectedResource(req, res) {
  const origin = publicOrigin(req);
  res.setHeader('Cache-Control', 'public, max-age=300');
  return res.status(200).json({
    resource: resourceUri(req),
    authorization_servers: [origin],
    scopes_supported: [OAUTH_SCOPE],
    bearer_methods_supported: ['header'],
    resource_name: 'Beat Studio MCP',
    resource_documentation: `${origin}/`
  });
}
function authorizationServer(req, res) {
  const origin = publicOrigin(req);
  res.setHeader('Cache-Control', 'public, max-age=300');
  return res.status(200).json({
    issuer: origin,
    authorization_endpoint: `${origin}/oauth/authorize`,
    token_endpoint: `${origin}/oauth/token`,
    registration_endpoint: `${origin}/oauth/register`,
    response_types_supported: ['code'],
    grant_types_supported: ['authorization_code', 'refresh_token'],
    code_challenge_methods_supported: ['S256'],
    token_endpoint_auth_methods_supported: ['client_secret_basic', 'client_secret_post'],
    scopes_supported: [OAUTH_SCOPE, 'offline_access'],
    client_id_metadata_document_supported: false
  });
}
function validateAuthorizeParams(req, params) {
  const client = resolveClient(params.client_id || '');
  if (!client) return { error: 'invalid_client', description: 'Unknown client_id.' };
  if (client.kind === 'preregistered' && !preregisteredConfigured()) {
    return { status: 503, error: 'server_error', description: 'OAuth client secret is not configured: set BEAT_STUDIO_OAUTH_CLIENT_SECRET in Vercel, then redeploy.' };
  }
  if (params.response_type !== 'code') return { error: 'unsupported_response_type', description: 'Only response_type=code is supported.' };
  if (!clientAllowsRedirect(client, params.redirect_uri || '')) {
    return { error: 'invalid_request', description: 'redirect_uri is not registered for this client.' };
  }
  if (!params.code_challenge || params.code_challenge_method !== 'S256') {
    return { error: 'invalid_request', description: 'PKCE with code_challenge_method=S256 is required.' };
  }
  const scope = normalizeScope(params.scope);
  if (!scope) return { error: 'invalid_scope', description: `Supported scopes: ${OAUTH_SCOPE} offline_access.` };
  if (!validResource(req, params.resource)) {
    return { error: 'invalid_target', description: `resource must be ${resourceUri(req)}.` };
  }
  return { client, scope };
}
function authorizePage(req, res, params, errorMessage = '') {
  const client = resolveClient(params.client_id || '');
  const fields = ['response_type', 'client_id', 'redirect_uri', 'scope', 'state', 'code_challenge', 'code_challenge_method', 'resource'];
  const hidden = fields.filter(f => params[f]).map(f => `<input type="hidden" name="${f}" value="${escapeHtml(params[f])}">`).join('');
  let redirectHost = '';
  try { redirectHost = new URL(params.redirect_uri).host; } catch {}
  noStore(res);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'");
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  return res.status(errorMessage ? 401 : 200).send(`<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Autoriser Beat Studio</title><style>
body{font-family:system-ui,-apple-system,Segoe UI,sans-serif;background:#101014;color:#f4f1ea;margin:0;padding:24px}
main{max-width:520px;margin:8vh auto;background:#1a1a21;border:1px solid #33333f;border-radius:18px;padding:28px}
h1{font-size:24px;margin:0 0 12px}p{line-height:1.55;color:#cfc9bd}label{display:block;margin:20px 0 8px;font-weight:600}
input[type=password]{width:100%;box-sizing:border-box;padding:13px;border-radius:10px;border:1px solid #454554;background:#101014;color:#fff;font-size:16px}
button{width:100%;margin-top:18px;padding:14px;border:0;border-radius:10px;background:#e8b34b;color:#17130a;font-size:16px;font-weight:700}
.error{background:#3a1717;border:1px solid #7a2d2d;color:#ffd7d7;padding:12px;border-radius:10px}
.meta{font-size:14px;word-break:break-word}.muted{font-size:13px;color:#9d9688}
</style></head><body><main>
<h1>Autoriser l’accès à Beat Studio</h1>
<p><strong>${escapeHtml(client?.client_name || 'Client MCP')}</strong> demande l’accès aux outils Beat Studio via MCP.</p>
<p class="meta">Redirection après autorisation : <strong>${escapeHtml(redirectHost)}</strong></p>
${errorMessage ? `<p class="error">${escapeHtml(errorMessage)}</p>` : ''}
<form method="post" action="/oauth/authorize">${hidden}
<label for="owner_code">Code d’approbation propriétaire</label>
<input id="owner_code" name="owner_code" type="password" autocomplete="current-password" required autofocus>
<p class="muted">C’est ton token MCP actuel, ou BEAT_STUDIO_OAUTH_OWNER_SECRET si tu l’as défini dans Vercel. Il reste entre ton navigateur et ton serveur Beat Studio.</p>
<button type="submit">Autoriser</button></form>
</main></body></html>`);
}
async function authorize(req, res) {
  if (!oauthConfigured()) return jsonError(res, 503, 'server_error', 'OAuth is not configured: set BEAT_STUDIO_MCP_TOKEN in Vercel, then redeploy.');
  const params = req.method === 'POST' ? parseBody(req) : Object.fromEntries(queryOf(req));
  const checked = validateAuthorizeParams(req, params);
  if (checked.error) return jsonError(res, checked.status || 400, checked.error, checked.description);
  if (req.method === 'GET') return authorizePage(req, res, params);
  if (req.method !== 'POST') return jsonError(res, 405, 'invalid_request', 'Method not allowed.');
  if (!safeEqual(String(params.owner_code || ''), ownerSecret())) {
    await new Promise(resolve => setTimeout(resolve, 500));
    return authorizePage(req, res, params, 'Code d’approbation incorrect.');
  }
  const code = issueToken({
    typ: 'authorization_code', iss: publicOrigin(req), aud: resourceUri(req),
    client_id: params.client_id, redirect_uri: params.redirect_uri,
    code_challenge: params.code_challenge, scope: checked.scope
  }, 300);
  if (!code) return jsonError(res, 503, 'server_error', 'OAuth signing is not configured.');
  const target = new URL(params.redirect_uri);
  target.searchParams.set('code', code);
  if (params.state) target.searchParams.set('state', params.state);
  noStore(res);
  res.setHeader('Location', target.toString());
  return res.status(302).end();
}
function clientCredentials(req, body) {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Basic ')) {
    try {
      const decoded = Buffer.from(auth.slice(6), 'base64').toString('utf8');
      const sep = decoded.indexOf(':');
      if (sep > 0) return { client_id: decodeURIComponent(decoded.slice(0, sep)), client_secret: decodeURIComponent(decoded.slice(sep + 1)) };
    } catch {}
  }
  return { client_id: body.client_id || '', client_secret: body.client_secret || '' };
}
function issueTokens(req, clientId, scope) {
  const base = { iss: publicOrigin(req), aud: resourceUri(req), client_id: clientId, scope };
  const access = issueToken({ ...base, typ: 'access_token' }, 3600);
  const refresh = issueToken({ ...base, typ: 'refresh_token' }, 30 * 24 * 3600);
  if (!access || !refresh) return null;
  return { access_token: access, token_type: 'Bearer', expires_in: 3600, refresh_token: refresh, scope };
}
function token(req, res) {
  if (req.method !== 'POST') return jsonError(res, 405, 'invalid_request', 'Method not allowed.');
  if (!oauthConfigured()) return jsonError(res, 503, 'server_error', 'OAuth is not configured.');
  const body = parseBody(req);
  const { client_id, client_secret } = clientCredentials(req, body);
  const client = resolveClient(client_id);
  if (!client || !verifyClientSecret(client, client_secret)) {
    res.setHeader('WWW-Authenticate', 'Basic realm="beat-studio-oauth"');
    return jsonError(res, 401, 'invalid_client', 'Client authentication failed.');
  }
  if (!validResource(req, body.resource)) return jsonError(res, 400, 'invalid_target', `resource must be ${resourceUri(req)}.`);
  if (body.grant_type === 'authorization_code') {
    const code = verifyToken(body.code || '', 'authorization_code');
    if (!code || code.iss !== publicOrigin(req) || code.aud !== resourceUri(req) || code.client_id !== client_id) {
      return jsonError(res, 400, 'invalid_grant', 'Authorization code is invalid or expired.');
    }
    if (body.redirect_uri !== code.redirect_uri) return jsonError(res, 400, 'invalid_grant', 'redirect_uri does not match the authorization request.');
    if (!pkceMatches(body.code_verifier || '', code.code_challenge)) {
      return jsonError(res, 400, 'invalid_grant', 'PKCE code_verifier does not match.');
    }
    const tokens = issueTokens(req, client_id, code.scope || OAUTH_SCOPE);
    if (!tokens) return jsonError(res, 503, 'server_error', 'OAuth signing is not configured.');
    noStore(res); return res.status(200).json(tokens);
  }
  if (body.grant_type === 'refresh_token') {
    const refresh = verifyToken(body.refresh_token || '', 'refresh_token');
    if (!refresh || refresh.iss !== publicOrigin(req) || refresh.aud !== resourceUri(req) || refresh.client_id !== client_id) {
      return jsonError(res, 400, 'invalid_grant', 'Refresh token is invalid or expired.');
    }
    const tokens = issueTokens(req, client_id, refresh.scope || OAUTH_SCOPE);
    if (!tokens) return jsonError(res, 503, 'server_error', 'OAuth signing is not configured.');
    noStore(res); return res.status(200).json(tokens);
  }
  return jsonError(res, 400, 'unsupported_grant_type', 'Only authorization_code and refresh_token are supported.');
}
function register(req, res) {
  if (req.method !== 'POST') return jsonError(res, 405, 'invalid_request', 'Method not allowed.');
  if (!oauthConfigured()) return jsonError(res, 503, 'server_error', 'OAuth is not configured.');
  const result = registerDynamicClient(parseBody(req));
  if (result.error) return jsonError(res, 400, result.error, result.error_description);
  noStore(res); return res.status(201).json(result);
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).end();
  const route = routeOf(req);
  if (route === 'protected-resource') return protectedResource(req, res);
  if (route === 'authorization-server') return authorizationServer(req, res);
  if (route === 'authorize') return authorize(req, res);
  if (route === 'token') return token(req, res);
  if (route === 'register') return register(req, res);
  return jsonError(res, 404, 'invalid_request', 'Unknown OAuth route.');
}
export { preregisteredClientId };
