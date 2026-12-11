import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface PoolEffectProps {
  intense?: boolean;
}

const INTENSE_SIZE = 864;
const NORMAL_SIZE = 288;

const intenseRadius =
  'radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.90) 0%, hsl(var(--primary) / 0.36) 30%, transparent 60%)';
const normalRadius =
  'radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.30) 0%, hsl(var(--primary) / 0.12) 30%, transparent 55%)';

export function PoolEffect({ intense = false }: PoolEffectProps) {
  const glowRef = useRef<HTMLDivElement>(null);
  const [settling, setSettling] = useState(false);

  useEffect(() => {
    const timers: number[] = [];
    if (intense) {
      timers.push(window.setTimeout(() => setSettling(false), 0));
    } else {
      timers.push(window.setTimeout(() => setSettling(true), 0));
      timers.push(window.setTimeout(() => setSettling(false), 600));
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [intense]);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    const half = INTENSE_SIZE / 2;
    const mouse = { x: 0.5, y: 0.5 };
    const smooth = { x: 0.5, y: 0.5 };
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let rafId = 0;

    const apply = () => {
      el.style.transform = `translate3d(${smooth.x * vw - half}px, ${smooth.y * vh - half}px, 0)`;
    };

    const tick = () => {
      rafId = 0;
      smooth.x += (mouse.x - smooth.x) * 0.08;
      smooth.y += (mouse.y - smooth.y) * 0.08;
      const settled =
        Math.abs(mouse.x - smooth.x) < 0.0005 && Math.abs(mouse.y - smooth.y) < 0.0005;
      if (settled) {
        smooth.x = mouse.x;
        smooth.y = mouse.y;
      }
      apply();
      // Pausa o rAF quando o brilho já alcançou o ponteiro (evita repaint contínuo).
      if (!settled) rafId = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerMove = (e: MouseEvent) => {
      mouse.x = e.clientX / vw;
      mouse.y = e.clientY / vh;
      kick();
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      mouse.x = t.clientX / vw;
      mouse.y = t.clientY / vh;
      kick();
    };

    const onResize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      apply();
    };

    apply();
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const elevated = intense || settling;

  return (
    <div
      className={`fixed inset-0 pointer-events-none overflow-hidden ${
        elevated ? 'z-[65]' : 'z-0'
      }`}
    >
      <div
        ref={glowRef}
        className="absolute"
        style={{
          left: 0,
          top: 0,
          width: INTENSE_SIZE,
          height: INTENSE_SIZE,
          willChange: 'transform',
        }}
      >
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ background: intenseRadius, filter: 'blur(32px)', willChange: 'opacity' }}
          initial={false}
          animate={{ opacity: intense ? 1 : 0 }}
          transition={{ duration: 0.6 }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            left: '50%',
            top: '50%',
            width: NORMAL_SIZE,
            height: NORMAL_SIZE,
            background: normalRadius,
            filter: 'blur(18px)',
            willChange: 'opacity',
          }}
          initial={false}
          animate={{ opacity: intense ? 0 : 1, x: '-50%', y: '-50%' }}
          transition={{ duration: 0.6 }}
        />
      </div>
    </div>
  );
}
