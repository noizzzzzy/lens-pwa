export type AudioDemoKey =
  | 'dither_harsh'
  | 'dither_smooth'
  | 'midi_dead'
  | 'midi_human'
  | 'dom7_hang'
  | 'dom7_resolve';

let sharedCtx: AudioContext | null = null;
let activeMasterGain: GainNode | null = null;
let activeSources: AudioScheduledSourceNode[] = [];
let activeTimer: number | null = null;
let activeAudioEl: HTMLAudioElement | null = null;
let playbackToken = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedCtx || sharedCtx.state === 'closed') {
    sharedCtx = new Ctor();
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume();
  }
  return sharedCtx;
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

function scheduleCompletion(delayMs: number, token: number, onEnded: () => void): void {
  activeTimer = window.setTimeout(() => {
    if (token !== playbackToken) return;
    stopAllAudio();
    onEnded();
  }, delayMs);
}

function playDitherDemo(
  ctx: AudioContext,
  dest: AudioNode,
  withDither: boolean,
  token: number,
  onEnded: () => void
): void {
  const durationSec = 2.4;
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  // 4-bit signed quantization step across [-1, 1]
  const quantScale = 7;
  const step = 1 / quantScale;

  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const attack = Math.min(1, t / 0.015);
    const decay = Math.exp(-t * 2.0);
    const rawSample = 0.68 * attack * decay * Math.sin(2 * Math.PI * 330 * t);

    // TPDF dither breaks staircase correlation at low amplitudes
    const dither = withDither ? (Math.random() - Math.random()) * step : 0;
    const quantized = Math.round((rawSample + dither) * quantScale) / quantScale;
    const tailFade = t > durationSec - 0.06 ? Math.max(0, (durationSec - t) / 0.06) : 1;
    data[i] = Math.max(-1, Math.min(1, quantized)) * 0.6 * tailFade;
  }

  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.connect(dest);
  activeSources.push(src);
  src.start(ctx.currentTime + 0.02);

  scheduleCompletion(Math.ceil(durationSec * 1000) + 60, token, onEnded);
}

function schedulePercHit(
  ctx: AudioContext,
  dest: AudioNode,
  noiseBuffer: AudioBuffer,
  when: number,
  gainAmount: number,
  baseFreq: number
): void {
  const osc = ctx.createOscillator();
  const oscGain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(baseFreq, when);
  osc.frequency.exponentialRampToValueAtTime(92, when + 0.055);

  oscGain.gain.setValueAtTime(0.001, when);
  oscGain.gain.linearRampToValueAtTime(gainAmount * 0.75, when + 0.004);
  oscGain.gain.exponentialRampToValueAtTime(0.001, when + 0.09);

  osc.connect(oscGain);
  oscGain.connect(dest);
  osc.start(when);
  osc.stop(when + 0.1);
  activeSources.push(osc);

  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1950, when);
  filter.Q.setValueAtTime(1.6, when);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.001, when);
  noiseGain.gain.linearRampToValueAtTime(gainAmount * 0.45, when + 0.002);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, when + 0.045);

  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(dest);
  noise.start(when);
  noise.stop(when + 0.055);
  activeSources.push(noise);
}

function playMidiDemo(
  ctx: AudioContext,
  dest: AudioNode,
  humanize: boolean,
  token: number,
  onEnded: () => void
): void {
  const hitCount = 8;
  const stepSec = 0.18;
  const start = ctx.currentTime + 0.04;
  const noiseBuffer = createNoiseBuffer(ctx, 0.08);
  const grooveAccents = [0.85, 0.38, 0.56, 0.34, 0.78, 0.4, 0.6, 0.42];

  let lastTime = start;
  for (let i = 0; i < hitCount; i++) {
    const jitter = humanize ? (Math.random() * 2 - 1) * 0.012 : 0;
    const hitTime = Math.max(start, start + i * stepSec + jitter);
    const accent = humanize ? grooveAccents[i] + (Math.random() * 2 - 1) * 0.05 : 0.58;
    const freq = humanize ? 235 + (Math.random() * 2 - 1) * 10 : 235;
    schedulePercHit(ctx, dest, noiseBuffer, hitTime, Math.max(0.2, accent), freq);
    if (hitTime > lastTime) lastTime = hitTime;
  }

  const totalMs = Math.ceil((lastTime - ctx.currentTime + 0.18) * 1000);
  scheduleCompletion(totalMs, token, onEnded);
}

function scheduleChord(
  ctx: AudioContext,
  dest: AudioNode,
  freqs: number[],
  startTime: number,
  durationSec: number,
  peakGain: number
): void {
  const perNoteGain = peakGain / Math.max(1, freqs.length);
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1450, startTime);
  filter.connect(dest);

  for (const freq of freqs) {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    const overtone = ctx.createOscillator();
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq, startTime);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(perNoteGain, startTime + 0.03);
    env.gain.setValueAtTime(perNoteGain * 0.85, startTime + Math.max(0.04, durationSec - 0.14));
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

    osc.connect(env);
    overtone.connect(env);
    env.connect(filter);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + durationSec + 0.02);
    overtone.stop(startTime + durationSec + 0.02);
    activeSources.push(osc, overtone);
  }
}

function playDom7Demo(
  ctx: AudioContext,
  dest: AudioNode,
  resolve: boolean,
  token: number,
  onEnded: () => void
): void {
  const t0 = ctx.currentTime + 0.03;
  // C major -> F major -> G7 (hanging tritone) [-> delayed C major]
  const chordC = [261.63, 329.63, 392.0];
  const chordF = [261.63, 349.23, 440.0];
  const chordG7 = [246.94, 293.66, 349.23, 392.0];
  const chordCResolve = [261.63, 329.63, 392.0, 523.25];

  scheduleChord(ctx, dest, chordC, t0, 0.72, 0.65);
  scheduleChord(ctx, dest, chordF, t0 + 0.75, 0.72, 0.65);

  if (resolve) {
    scheduleChord(ctx, dest, chordG7, t0 + 1.5, 1.12, 0.7);
    scheduleChord(ctx, dest, chordCResolve, t0 + 2.65, 1.3, 0.72);
    scheduleCompletion(4050, token, onEnded);
  } else {
    scheduleChord(ctx, dest, chordG7, t0 + 1.5, 1.45, 0.7);
    scheduleCompletion(3020, token, onEnded);
  }
}

/**
 * Stops any active Web Audio synthesis or local HTMLAudio playback immediately.
 */
export function stopAllAudio(): void {
  playbackToken += 1;

  if (activeTimer !== null) {
    window.clearTimeout(activeTimer);
    activeTimer = null;
  }

  for (const src of activeSources) {
    try {
      src.stop();
    } catch {
      // Ignore already-stopped nodes.
    }
    try {
      src.disconnect();
    } catch {
      // Ignore disconnect errors.
    }
  }
  activeSources = [];

  if (activeMasterGain) {
    try {
      activeMasterGain.disconnect();
    } catch {
      // Ignore disconnect errors.
    }
    activeMasterGain = null;
  }

  if (activeAudioEl) {
    activeAudioEl.onended = null;
    activeAudioEl.onerror = null;
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {
      // Ignore pause errors.
    }
    activeAudioEl = null;
  }
}

/**
 * Synthesizes and plays one of the three A/B sensory mechanism demos.
 */
export function playSensoryDemo(demoKey: AudioDemoKey, onEnded: () => void): void {
  stopAllAudio();
  const ctx = getAudioContext();
  if (!ctx) {
    onEnded();
    return;
  }

  const token = playbackToken;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.85, ctx.currentTime);
  master.connect(ctx.destination);
  activeMasterGain = master;

  switch (demoKey) {
    case 'dither_harsh':
      playDitherDemo(ctx, master, false, token, onEnded);
      break;
    case 'dither_smooth':
      playDitherDemo(ctx, master, true, token, onEnded);
      break;
    case 'midi_dead':
      playMidiDemo(ctx, master, false, token, onEnded);
      break;
    case 'midi_human':
      playMidiDemo(ctx, master, true, token, onEnded);
      break;
    case 'dom7_hang':
      playDom7Demo(ctx, master, false, token, onEnded);
      break;
    case 'dom7_resolve':
      playDom7Demo(ctx, master, true, token, onEnded);
      break;
  }
}

/**
 * Plays an imported local audio object URL or stream URL and invokes onEnded on completion/error.
 */
export function playLocalAudioUrl(url: string, onEnded: () => void): void {
  stopAllAudio();
  if (typeof Audio === 'undefined' || !url) {
    onEnded();
    return;
  }

  const token = playbackToken;
  const audio = new Audio(url);
  activeAudioEl = audio;

  const finish = () => {
    if (token !== playbackToken) return;
    if (activeAudioEl === audio) {
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
      activeAudioEl = null;
    }
    onEnded();
  };

  audio.onended = finish;
  audio.onerror = finish;
  void audio.play().catch(finish);
}
