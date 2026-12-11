import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ensureBootAudio, playCoinChime } from './bootSound';
import { MONO_FONT, BG_DARK_HSL } from '../lib/constants';

interface BootScreenProps {
  onComplete: () => void;
  ready: boolean;
}

const MIN_BOOT_MS = 600;
const MAX_BOOT_MS = 4000;
const FADE_IN_MS = 300;
const REVEAL_MS = 650;
const SIGNATURE_SRC = '/portfolio-cavalcante/images/navbar/logo-navbar-darkmode.png';

const irisGradient = (radius: number) =>
  `radial-gradient(circle at 50% 50%, transparent 0px, transparent ${radius}px, ${BG_DARK_HSL} ${radius + 2}px)`;

export function BootScreen({ onComplete, ready }: BootScreenProps) {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<'in' | 'hold' | 'reveal'>('in');
  const overlayRef = useRef<HTMLDivElement>(null);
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
    const skip = () => setPhase((p) => (p === 'reveal' ? p : 'reveal'));
    window.addEventListener('pointerdown', skip);
    window.addEventListener('keydown', skip);
    window.addEventListener('touchstart', skip, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', skip);
      window.removeEventListener('keydown', skip);
      window.removeEventListener('touchstart', skip);
    };
  }, []);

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
    const el = overlayRef.current;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - from) / REVEAL_MS);
      const eased = 1 - Math.pow(1 - p, 3);
      const radius = eased * maxR;
      if (el) el.style.backgroundImage = irisGradient(radius);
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

  return (
    <div className="fixed inset-0 z-[60]" aria-label="Carregando" role="status">
      <div
        ref={overlayRef}
        className="absolute inset-0"
        style={{ backgroundImage: irisGradient(0), willChange: 'background-image' }}
      />

      <div className="absolute inset-0 flex items-center justify-center px-6 text-center pointer-events-none">
        <motion.div
          className="w-[26vw] max-w-[150px] min-w-[88px]"
          initial={{ opacity: 0, scale: 0.94, filter: 'blur(6px)' }}
          animate={
            phase === 'reveal'
              ? { opacity: 0, scale: 1.05, filter: 'blur(2px)' }
              : phase === 'hold' && !ready
                ? { opacity: 1, scale: [1, 1.02, 1], filter: 'blur(0px)' }
                : { opacity: 1, scale: 1, filter: 'blur(0px)' }
          }
          transition={
            phase === 'reveal'
              ? { duration: reduceMotion ? 0.01 : 0.25, ease: 'easeOut' }
              : phase === 'hold' && !ready
                ? { duration: reduceMotion ? 0.01 : 1.2, ease: 'easeInOut', repeat: Infinity }
                : { duration: reduceMotion ? 0.01 : 0.32, ease: 'easeOut' }
          }
        >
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
        </motion.div>
      </div>
    </div>
  );
}
