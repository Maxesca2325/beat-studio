// Measured mastering/export planning for Beat Studio.
//
// The browser (index.html) carries an inline copy of the DSP below because it
// is a standalone page; keep the two in sync. This module is the canonical,
// Node-testable version and also builds the MCP export plans.
//
// Loudness is a BS.1770-style approximation: K-weighting (pre-filter shelf +
// RLB high-pass, RBJ biquads designed at the actual sample rate), 400 ms
// blocks with 75% overlap, absolute gate -70 LUFS and relative gate -10 LU.
// True peak is a 4x windowed-sinc oversampling approximation evaluated around
// near-peak intervals. Both are labelled approximations in the UI/MCP output:
// good enough to hit a streaming target, not a certified meter.

import { MIX_PRESETS, GENRE_DEFAULT_TRADITION } from './mixPresets.js';

export const EXPORT_SAMPLE_RATE = 44100;
export const MP3_PREVIEW_BITRATE_KBPS = 320;

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dbToLin = db => Math.pow(10, db / 20);
const linToDb = lin => 20 * Math.log10(lin);

// --- Streaming target -------------------------------------------------------
// mixPreset.lufsStreaming may be a number, "-10 à -8.5", or
// "album -16 à -14 / trailer -12 à -11": take the midpoint of the first range.
export function parseLoudnessValue(value, fallback) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  const nums = String(value ?? '').match(/-?\d+(?:[.,]\d+)?/g);
  if (!nums || !nums.length) return fallback;
  const parsed = nums.map(n => parseFloat(n.replace(',', '.')));
  return parsed.length >= 2 ? (parsed[0] + parsed[1]) / 2 : parsed[0];
}

export function streamingTarget(project = {}) {
  const mp = project.mixPreset || {};
  let lufs = parseLoudnessValue(mp.lufsStreaming, NaN);
  let truePeakDbTp = parseLoudnessValue(mp.tpStreaming, NaN);
  let source = 'mixPreset';
  let tradition = mp.tradition || project.tradition || null;
  if (!Number.isFinite(lufs) || !Number.isFinite(truePeakDbTp)) {
    tradition = tradition && MIX_PRESETS[tradition] ? tradition
      : GENRE_DEFAULT_TRADITION[project.genre] || null;
    const preset = tradition ? MIX_PRESETS[tradition] : null;
    if (preset) {
      if (!Number.isFinite(lufs)) lufs = parseLoudnessValue(preset.lufsStreaming, -14);
      if (!Number.isFinite(truePeakDbTp)) truePeakDbTp = parseLoudnessValue(preset.tpStreaming, -1);
      source = 'genre-preset';
    } else {
      if (!Number.isFinite(lufs)) lufs = -14;
      if (!Number.isFinite(truePeakDbTp)) truePeakDbTp = -1;
      source = 'default-streaming';
    }
  }
  return {
    lufs: +clamp(lufs, -16, -7).toFixed(2),
    truePeakDbTp: +clamp(truePeakDbTp, -3, -0.3).toFixed(2),
    source,
    tradition,
  };
}

// --- K-weighting ------------------------------------------------------------
function highShelfCoeffs(sampleRate, f0, gainDb, q) {
  const w = 2 * Math.PI * f0 / sampleRate;
  const cos = Math.cos(w), sin = Math.sin(w);
  const A = Math.pow(10, gainDb / 40);
  const alpha = sin / (2 * q);
  const sqA = Math.sqrt(A);
  const b0 = A * ((A + 1) + (A - 1) * cos + 2 * sqA * alpha);
  const b1 = -2 * A * ((A - 1) + (A + 1) * cos);
  const b2 = A * ((A + 1) + (A - 1) * cos - 2 * sqA * alpha);
  const a0 = (A + 1) - (A - 1) * cos + 2 * sqA * alpha;
  const a1 = 2 * ((A - 1) - (A + 1) * cos);
  const a2 = (A + 1) - (A - 1) * cos - 2 * sqA * alpha;
  return { b: [b0 / a0, b1 / a0, b2 / a0], a: [1, a1 / a0, a2 / a0] };
}
function highPassCoeffs(sampleRate, f0, q) {
  const w = 2 * Math.PI * f0 / sampleRate;
  const cos = Math.cos(w), sin = Math.sin(w);
  const alpha = sin / (2 * q);
  const b0 = (1 + cos) / 2, b1 = -(1 + cos), b2 = (1 + cos) / 2;
  const a0 = 1 + alpha, a1 = -2 * cos, a2 = 1 - alpha;
  return { b: [b0 / a0, b1 / a0, b2 / a0], a: [1, a1 / a0, a2 / a0] };
}
// BS.1770 K-weighting stage parameters.
export function kWeightingCoeffs(sampleRate) {
  return {
    preFilter: highShelfCoeffs(sampleRate, 1681.974450955533, 3.999843853973347, 0.7071752369554196),
    rlb: highPassCoeffs(sampleRate, 38.13547087602444, 0.5003270373238773),
  };
}
function runBiquad(input, { b, a }, out) {
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < input.length; i++) {
    const x = input[i];
    const y = b[0] * x + b[1] * x1 + b[2] * x2 - a[1] * y1 - a[2] * y2;
    out[i] = y; x2 = x1; x1 = x; y2 = y1; y1 = y;
  }
  return out;
}

// --- Measurement ------------------------------------------------------------
const TP_RADIUS = 8;
const tpPhaseCoeffs = (() => {
  const phases = [];
  for (let p = 1; p < 4; p++) {
    const d = p / 4, taps = [];
    for (let k = -TP_RADIUS + 1; k <= TP_RADIUS; k++) {
      const x = d - k;
      const sinc = Math.abs(x) < 1e-9 ? 1 : Math.sin(Math.PI * x) / (Math.PI * x);
      const t = x / TP_RADIUS;
      const win = Math.abs(t) >= 1 ? 0
        : 0.42 + 0.5 * Math.cos(Math.PI * t) + 0.08 * Math.cos(2 * Math.PI * t);
      taps.push({ k, c: sinc * win });
    }
    const sum = taps.reduce((s, t) => s + t.c, 0);
    taps.forEach(t => { t.c /= sum; });
    phases.push(taps);
  }
  return phases;
})();

export function truePeakLinear(channels) {
  let samplePeak = 0;
  for (const ch of channels) for (let i = 0; i < ch.length; i++) {
    const a = Math.abs(ch[i]); if (a > samplePeak) samplePeak = a;
  }
  if (!samplePeak) return { samplePeak: 0, truePeak: 0 };
  const threshold = samplePeak * 0.5;
  let truePeak = samplePeak;
  for (const ch of channels) {
    const n = ch.length;
    for (let i = 0; i < n - 1; i++) {
      if (Math.max(Math.abs(ch[i]), Math.abs(ch[i + 1])) <= threshold) continue;
      for (const taps of tpPhaseCoeffs) {
        let v = 0;
        for (const { k, c } of taps) {
          const idx = clamp(i + k, 0, n - 1);
          v += c * ch[idx];
        }
        const a = Math.abs(v); if (a > truePeak) truePeak = a;
      }
    }
  }
  return { samplePeak, truePeak };
}

export function measureLoudness(channels, sampleRate = EXPORT_SAMPLE_RATE) {
  const chans = channels.filter(Boolean);
  const length = chans.length ? chans[0].length : 0;
  const { samplePeak, truePeak } = truePeakLinear(chans);
  const result = {
    integratedLufs: -Infinity,
    truePeakDbTp: truePeak ? linToDb(truePeak) : -Infinity,
    samplePeakDbFs: samplePeak ? linToDb(samplePeak) : -Infinity,
    sampleRate,
    durationSec: length / sampleRate,
  };
  if (!length || !samplePeak) return result;

  const { preFilter, rlb } = kWeightingCoeffs(sampleRate);
  const prefix = new Float64Array(length + 1);
  const stage = new Float32Array(length);
  const filtered = new Float32Array(length);
  for (const ch of chans) {
    runBiquad(ch, preFilter, stage);
    runBiquad(stage, rlb, filtered);
    for (let i = 0; i < length; i++) prefix[i + 1] += filtered[i] * filtered[i];
  }
  // prefix currently holds per-index sums; make it cumulative.
  for (let i = 0; i < length; i++) prefix[i + 1] += prefix[i];

  const blockLen = Math.min(length, Math.round(0.4 * sampleRate));
  const hop = Math.max(1, Math.round(0.1 * sampleRate));
  const blockMeanSquares = [];
  for (let start = 0; start + blockLen <= length; start += hop) {
    blockMeanSquares.push((prefix[start + blockLen] - prefix[start]) / blockLen);
  }
  if (!blockMeanSquares.length) blockMeanSquares.push(prefix[length] / length);

  const loudnessOf = ms => -0.691 + 10 * Math.log10(ms);
  const absGated = blockMeanSquares.filter(ms => ms > 0 && loudnessOf(ms) > -70);
  if (!absGated.length) return result;
  const ungated = absGated.reduce((s, ms) => s + ms, 0) / absGated.length;
  const relativeThreshold = loudnessOf(ungated) - 10;
  const gated = absGated.filter(ms => loudnessOf(ms) > relativeThreshold);
  const mean = (gated.length ? gated : absGated)
    .reduce((s, ms) => s + ms, 0) / (gated.length ? gated.length : absGated.length);
  result.integratedLufs = loudnessOf(mean);
  return result;
}

// --- Limiter + gain to target ----------------------------------------------
// Lookahead peak limiter: sliding-minimum desired gain over a ~6 ms lookahead
// window, backward-smoothed attack, forward-smoothed release. Stereo-linked.
export function applyLookaheadLimiter(channels, ceilingLinear, sampleRate = EXPORT_SAMPLE_RATE) {
  const n = channels.length ? channels[0].length : 0;
  if (!n || !(ceilingLinear > 0)) return { maxGainReductionDb: 0 };
  const desired = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let peak = 0;
    for (const ch of channels) peak = Math.max(peak, Math.abs(ch[i]));
    desired[i] = peak > ceilingLinear ? ceilingLinear / peak : 1;
  }
  const lookahead = Math.max(16, Math.round(0.006 * sampleRate));
  const gain = new Float32Array(n);
  const deque = [];
  let head = 0;
  const pushIndex = idx => {
    while (deque.length > head && desired[deque[deque.length - 1]] >= desired[idx]) deque.pop();
    deque.push(idx);
  };
  for (let idx = 0; idx < Math.min(n, lookahead); idx++) pushIndex(idx);
  for (let i = 0; i < n; i++) {
    const add = i + lookahead;
    if (add < n) pushIndex(add);
    while (deque.length > head && deque[head] < i) head++;
    // The window [i, i+lookahead] minimum: also consider desired[i] itself.
    gain[i] = Math.min(desired[i], deque.length > head ? desired[deque[head]] : 1);
    if (head > 4096) { deque.splice(0, head); head = 0; }
  }
  // Attack smoothing (backward): gain may only rise gradually going earlier.
  const attackK = 1 - Math.exp(-1 / (0.002 * sampleRate));
  for (let i = n - 2; i >= 0; i--) {
    const limit = gain[i + 1] + (1 - gain[i + 1]) * attackK;
    if (gain[i] > limit) gain[i] = limit;
  }
  // Release smoothing (forward), never above the lookahead gain.
  const releaseK = 1 - Math.exp(-1 / (0.08 * sampleRate));
  let prev = gain[0], minGain = gain[0];
  for (let i = 0; i < n; i++) {
    if (i > 0) {
      const limit = prev + (1 - prev) * releaseK;
      if (gain[i] > limit) gain[i] = limit;
      prev = gain[i];
    }
    if (gain[i] < minGain) minGain = gain[i];
    if (gain[i] !== 1) for (const ch of channels) ch[i] *= gain[i];
  }
  return { maxGainReductionDb: minGain < 1 ? -linToDb(minGain) : 0 };
}

export function masterChannels(channels, sampleRate = EXPORT_SAMPLE_RATE, target) {
  const before = measureLoudness(channels, sampleRate);
  let after = before;
  let totalGainDb = 0;
  let maxGainReductionDb = 0;
  let iterations = 0;
  if (!Number.isFinite(before.integratedLufs)) {
    return { before, after, target, totalGainDb, maxGainReductionDb, iterations, silence: true };
  }
  for (let iter = 0; iter < 3; iter++) {
    const diff = target.lufs - after.integratedLufs;
    if (Math.abs(diff) < 0.15) break;
    let gainDb = clamp(diff, -18, iter === 0 ? 15 : 3.5);
    // Bound limiter work to ~7 dB: beyond that the beat would be crushed for
    // loudness; accept landing under target and report the measured value.
    if (gainDb > 0) gainDb = Math.min(gainDb, (target.truePeakDbTp - after.truePeakDbTp) + 7);
    const gain = dbToLin(gainDb);
    for (const ch of channels) for (let i = 0; i < ch.length; i++) ch[i] *= gain;
    totalGainDb += gainDb;
    // Sample ceiling: leave room for the measured intersample overshoot.
    const overshootDb = Math.max(0, after.truePeakDbTp - after.samplePeakDbFs);
    const ceilingDb = Math.min(-0.1, target.truePeakDbTp - overshootDb - 0.1);
    const lim = applyLookaheadLimiter(channels, dbToLin(ceilingDb), sampleRate);
    maxGainReductionDb = Math.max(maxGainReductionDb, lim.maxGainReductionDb);
    iterations++;
    after = measureLoudness(channels, sampleRate);
  }
  // Final true-peak safety: if the approximation still reads over target,
  // scale down by the excess (loudness gives way to the ceiling).
  if (after.truePeakDbTp > target.truePeakDbTp + 0.05) {
    const trimDb = target.truePeakDbTp - after.truePeakDbTp;
    const trim = dbToLin(trimDb);
    for (const ch of channels) for (let i = 0; i < ch.length; i++) ch[i] *= trim;
    totalGainDb += trimDb;
    after = measureLoudness(channels, sampleRate);
  }
  return { before, after, target, totalGainDb, maxGainReductionDb, iterations, silence: false };
}

// --- MCP export plan ---------------------------------------------------------
export function exportPlan(project = {}, format = 'wav', args = {}) {
  const target = streamingTarget(project);
  const isStems = format === 'stems-wav';
  const isMp3 = format === 'mp3';
  const mp3Preview = {
    automatic: !isStems && args.mp3Preview !== false,
    format: 'mp3',
    sampleRate: EXPORT_SAMPLE_RATE,
    bitrateKbps: MP3_PREVIEW_BITRATE_KBPS,
    button: 'Export MP3 aperçu',
    note: isStems
      ? 'Aperçu MP3 du mix complet seulement, pas des stems.'
      : 'Même master que le WAV : après un export WAV, le bouton MP3 réutilise le rendu mesuré sans re-rendre. Encodeur lamejs chargé à la demande dans un worker isolé.',
  };
  const mastering = isStems
    ? {
        applied: false,
        preserveRelativeLevels: true,
        safetyCeilingDbTp: -1,
        note: 'Stems sans normalisation loudness ni limiteur master (niveaux relatifs préservés, mute/solo ignorés, reverb/delay sends inclus) ; simple plafond de sécurité -1 dBTP par piste si nécessaire.',
      }
    : {
        applied: true,
        targetLufs: target.lufs,
        targetTruePeakDbTp: target.truePeakDbTp,
        targetSource: target.source,
        tradition: target.tradition,
        method: 'LUFS intégré mesuré (pondération K + gating, approximation BS.1770) et true peak 4x sur-échantillonné approximatif, gain vers la cible streaming du mixPreset, limiteur lookahead au plafond TP. Valeurs mesurées affichées dans Beat Studio après export.',
      };
  const button = isStems ? 'Stems WAV 44,1 kHz' : isMp3 ? 'Export MP3 aperçu' : 'Export WAV 44,1 kHz';
  return {
    format,
    render: 'browser-webaudio',
    sampleRate: EXPORT_SAMPLE_RATE,
    ...(args.sampleRate !== undefined && +args.sampleRate !== EXPORT_SAMPLE_RATE
      ? { requestedSampleRate: +args.sampleRate, sampleRateNote: 'Export Beat Studio fixé à 44100 Hz par défaut.' }
      : {}),
    channels: 2,
    ...(isMp3 ? { bitrateKbps: MP3_PREVIEW_BITRATE_KBPS } : { bitDepth: 16, dither: 'TPDF' }),
    mp3Preview,
    mastering,
    instructions:
      'Ouvre https://beat-studio-ruddy.vercel.app/, importe ce projet JSON (Import JSON), puis clique « ' + button + ' ». Export en 44100 Hz (44,1 kHz) par défaut.' +
      (isStems
        ? ' Chaque piste est rendue en WAV 44,1 kHz 16 bits sans normalisation loudness.'
        : ' Le rendu navigateur mesure LUFS/true peak, applique le gain vers ' + target.lufs + ' LUFS / ' + target.truePeakDbTp + ' dBTP (cible streaming du mixPreset) avec limiteur lookahead, et affiche les valeurs mesurées.') +
      (!isStems && !isMp3 && mp3Preview.automatic
        ? ' Pour l’aperçu MP3, clique ensuite « Export MP3 aperçu » : il réutilise automatiquement le même master.'
        : ''),
  };
}
