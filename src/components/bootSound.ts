declare global {
  interface Window {
    __bootAudioCtx?: AudioContext;
  }
}

function getBootAudio(): AudioContext | null {
  try {
    if (window.__bootAudioCtx) return window.__bootAudioCtx;
    const ctx = new AudioContext();
    window.__bootAudioCtx = ctx;
    return ctx;
  } catch {
    return null;
  }
}

export function ensureBootAudio(): void {
  const ctx = getBootAudio();
  if (ctx && ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
  }
}

export function playCoinChime(): void {
  const ctx = getBootAudio();
  if (!ctx || ctx.state !== 'running') return;

  try {
    const t0 = ctx.currentTime + 0.01;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'square';
    osc.frequency.setValueAtTime(987.77, t0);
    osc.frequency.setValueAtTime(1318.51, t0 + 0.08);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.16, t0 + 0.01);
    gain.gain.setValueAtTime(0.16, t0 + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.55);
    osc.start(t0);
    osc.stop(t0 + 0.56);
  } catch {
    /* áudio indisponível */
  }
}

export {};
