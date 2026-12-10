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

export function playCrtPowerOn(): () => void {
  const ctx = getBootAudio();
  if (!ctx || ctx.state !== 'running') return () => {};

  const cleanup: Array<() => void> = [];

  try {
    const t0 = ctx.currentTime + 0.01;
    const master = ctx.createGain();
    master.gain.setValueAtTime(1, t0);
    master.connect(ctx.destination);
    cleanup.push(() => {
      try {
        master.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
      } catch {
        /* noop */
      }
      setTimeout(() => {
        try {
          master.disconnect();
        } catch {
          /* noop */
        }
      }, 220);
    });

    // clique/batida do botão ao ligar
    const clickBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.08), ctx.sampleRate);
    const clickData = clickBuf.getChannelData(0);
    for (let i = 0; i < clickData.length; i++) {
      const k = 1 - i / clickData.length;
      clickData[i] = (Math.random() * 2 - 1) * Math.pow(k, 3);
    }
    const click = ctx.createBufferSource();
    click.buffer = clickBuf;
    const clickFilter = ctx.createBiquadFilter();
    clickFilter.type = 'lowpass';
    clickFilter.frequency.setValueAtTime(2200, t0);
    const clickGain = ctx.createGain();
    clickGain.gain.setValueAtTime(0.28, t0);
    clickGain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.08);
    click.connect(clickFilter);
    clickFilter.connect(clickGain);
    clickGain.connect(master);
    click.start(t0);
    click.stop(t0 + 0.09);

    const thump = ctx.createOscillator();
    const thumpGain = ctx.createGain();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(95, t0);
    thump.frequency.exponentialRampToValueAtTime(42, t0 + 0.18);
    thumpGain.gain.setValueAtTime(0.22, t0);
    thumpGain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.22);
    thump.connect(thumpGain);
    thumpGain.connect(master);
    thump.start(t0);
    thump.stop(t0 + 0.24);

    // estática leve de fundo
    const staticDur = 2;
    const staticBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * staticDur), ctx.sampleRate);
    const staticData = staticBuf.getChannelData(0);
    for (let i = 0; i < staticData.length; i++) {
      staticData[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = staticBuf;
    noise.loop = true;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 900;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 7000;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.0001, t0);
    noiseGain.gain.linearRampToValueAtTime(0.035, t0 + 0.25);
    noiseGain.gain.setValueAtTime(0.035, t0 + 1.4);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.2);
    noise.connect(hp);
    hp.connect(lp);
    lp.connect(noiseGain);
    noiseGain.connect(master);
    noise.start(t0 + 0.03);
    noise.stop(t0 + 2.3);
    cleanup.push(() => {
      try {
        noise.stop();
      } catch {
        /* noop */
      }
    });
  } catch {
    /* áudio indisponível */
  }

  return () => {
    cleanup.forEach((fn) => fn());
  };
}

export {};
