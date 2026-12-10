import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ensureBootAudio, playCoinChime } from './bootSound';
import { MONO_FONT, BG_DARK_HSL } from '../lib/constants';

interface BootScreenProps {
  onComplete: () => void;
  ready: boolean;
}

const MIN_BOOT_MS = 3000;
const MAX_BOOT_MS = 7000;
const FADE_IN_MS = 900;
const REVEAL_MS = 1400;
const SIGNATURE_SRC = '/portfolio-cavalcante/images/navbar/logo-navbar-darkmode.png';

export function BootScreen({ onComplete, ready }: BootScreenProps) {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<'in' | 'hold' | 'reveal'>('in');
  const [radius, setRadius] = useState(0);
  const onCompleteRef = useRef(onComplete);
  const readyRef = useRef(ready);
  const chimeRef = useRef(false);
  const startRef = useRef<number>(0);
  const doneRef = useRef(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    readyRef.current = ready;
  }, [ready]);

  useEffect(() => {
    const handleGesture = () => ensureBootAudio();
    window.addEventListener('pointerdown', handleGesture);
    window.addEventListener('keydown', handleGesture);
    return () => {
      window.removeEventListener('pointerdown', handleGesture);
      window.removeEventListener('keydown', handleGesture);
    };
  }, []);

  useEffect(() => {
    if (startRef.current === 0) startRef.current = performance.now();
    if (!chimeRef.current) {
      chimeRef.current = true;
      playCoinChime();
    }
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => setPhase((p) => (p === 'in' ? 'hold' : p)), reduceMotion ? 0 : FADE_IN_MS);
    return () => window.clearTimeout(t);
  }, [reduceMotion]);

  useEffect(() => {
    if (phase !== 'hold') return;

    const tryReveal = () => {
      const elapsed = performance.now() - startRef.current;
      const minDone = elapsed >= MIN_BOOT_MS;
      const maxDone = elapsed >= MAX_BOOT_MS;
      if ((minDone && readyRef.current) || maxDone) {
        setPhase('reveal');
        return true;
      }
      return false;
    };

    if (tryReveal()) return;
    const i = window.setInterval(() => {
      if (tryReveal()) window.clearInterval(i);
    }, 100);
    return () => window.clearInterval(i);
  }, [phase, ready]);

  useEffect(() => {
    if (phase !== 'reveal') return;

    if (reduceMotion) {
      if (doneRef.current) return;
      doneRef.current = true;
      onCompleteRef.current();
      return;
    }

    const maxR = Math.hypot(window.innerWidth, window.innerHeight) / 2 + 40;
    const from = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - from) / REVEAL_MS);
      const eased = 1 - Math.pow(1 - p, 3);
      setRadius(eased * maxR);
      if (p < 1) {
        raf = window.requestAnimationFrame(tick);
      } else if (!doneRef.current) {
        doneRef.current = true;
        onCompleteRef.current();
      }
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [phase, reduceMotion]);

  const mask =
    phase === 'reveal'
      ? `radial-gradient(circle at 50% 50%, transparent 0px, transparent ${radius}px, ${BG_DARK_HSL} ${radius + 2}px)`
      : undefined;

  return (
    <div className="fixed inset-0 z-[60]" aria-label="Carregando" role="status">
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: BG_DARK_HSL,
          ...(mask ? { WebkitMaskImage: mask, maskImage: mask } : {}),
        }}
      />

      <motion.div
        className="absolute inset-0 flex items-center justify-center px-6 text-center pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'reveal' ? 0 : 1 }}
        transition={{
          opacity: {
            duration: phase === 'reveal' ? 0.35 : reduceMotion ? 0.01 : FADE_IN_MS / 1000,
            ease: 'easeOut',
          },
        }}
      >
        <div className="w-[26vw] max-w-[150px] min-w-[88px]">
          <img
            src={SIGNATURE_SRC}
            alt="Lucas Cavalcante"
            width={150}
            height={150}
            className="block w-full h-auto select-none"
            draggable={false}
          />
          <p
            className="mt-4 w-full whitespace-nowrap text-center uppercase text-white/95 text-[9px] sm:text-[11px] md:text-xs tracking-[0.12em]"
            style={{ fontFamily: MONO_FONT }}
          >
            Lucas Cavalcante
          </p>
        </div>
      </motion.div>
    </div>
  );
}
