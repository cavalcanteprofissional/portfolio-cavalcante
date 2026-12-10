import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { ensureBootAudio, playCrtPowerOn } from './bootSound';
import { MONO_FONT } from '../lib/constants';

type BootLineType = 'header' | 'hw' | 'module' | 'info' | 'footer';

interface BootLine {
  type: BootLineType | 'gap';
  text: string;
  ok?: boolean;
}

const BOOT_LINES: BootLine[] = [
  { type: 'header', text: '  MSI MS-7C56 — American Megatrends UEFI v1.K0' },
  { type: 'header', text: '  BIOS Date: 02/09/2025 — Host: MUITOMALAKOI' },
  { type: 'gap', text: '' },
  { type: 'hw', text: '  CPU: AMD Ryzen 5 3600 @ 3.60GHz', ok: true },
  { type: 'hw', text: '  RAM: 16384MB DDR4', ok: true },
  { type: 'hw', text: '  GPU: NVIDIA GeForce RTX 4060 8GB', ok: true },
  { type: 'hw', text: '  NVMe: Storage 1024GB', ok: true },
  { type: 'gap', text: '' },
  { type: 'header', text: '  Enumerating expansion modules:' },
  { type: 'module', text: '    labgas-manager [Flask + Supabase]', ok: true },
  { type: 'module', text: '    sales-dashboard [Streamlit + Pandas]', ok: true },
  { type: 'module', text: '    chatbot-oficina [LangChain + FAISS]', ok: true },
  { type: 'module', text: '    human-recognition [OpenCV + sklearn]', ok: true },
  { type: 'module', text: '    trajectory-prediction [XGBoost + Folium]', ok: true },
  { type: 'module', text: '    br-stocks-pipeline [PyTorch + Prophet]', ok: true },
  { type: 'module', text: '    tweet-sentiment [BERT + NLTK]', ok: true },
  { type: 'module', text: '    app-reviews-qa [Hugging Face]', ok: true },
  { type: 'module', text: '    oficina-manager [Next.js + Supabase]', ok: true },
  { type: 'module', text: '    paraiso-frames [React + TypeScript]', ok: true },
  { type: 'module', text: '    ceara-alternativo [Next.js + Tailwind]', ok: true },
  { type: 'module', text: '    sanova-micromedicao [Cohere + Plotly]', ok: true },
  { type: 'module', text: '    pro-git-bot [LangChain + Ollama]', ok: true },
  { type: 'module', text: '    jobmatch-ai [FastAPI + XGBoost + Docker]', ok: true },
  { type: 'module', text: '    cd-price-tracker [Playwright + Next.js]', ok: true },
  { type: 'module', text: '    linktree-cavalcante [Next.js + Three.js]', ok: true },
  { type: 'gap', text: '' },
  { type: 'info', text: '  POST complete — all systems nominal.' },
  { type: 'footer', text: '  Booting: Lucas Cavalcante Systems v2.7.0' },
];

const SECTION_PAUSE = 20;
const LINE_GAP = 3;
const OK_DELAY = 8;
const PROMPT_DELAY = 60;
const TARGET_WIDTH = 48;
const TICK_MS = 1;
const TEXT_START_DELAY = 700;

const TYPE_STEP: Record<string, number> = {
  header: 30,
  hw: 16,
  module: 24,
  info: 24,
  footer: 24,
};

const lineDots = (line: BootLine): number => (line.ok ? Math.max(2, TARGET_WIDTH - line.text.length) : 0);
const typedLen = (line: BootLine): number => line.text.length + lineDots(line);
const stepFor = (line: BootLine): number => Math.max(1, TYPE_STEP[line.type] ?? 5);

interface BootScreenProps {
  onComplete: () => void;
  ready: boolean;
}

export function BootScreen({ onComplete, ready }: BootScreenProps) {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const [textStarted, setTextStarted] = useState(false);
  const [typingLine, setTypingLine] = useState(0);
  const [typingPos, setTypingPos] = useState(0);
  const [okLines, setOkLines] = useState<number[]>([]);
  const [showPrompt, setShowPrompt] = useState(false);
  const [done, setDone] = useState(false);
  const onCompleteRef = useRef(onComplete);
  const startedRef = useRef(false);
  const stopAudioRef = useRef<() => void>(() => {});

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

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
    if (startedRef.current) return;
    startedRef.current = true;
    stopAudioRef.current = playCrtPowerOn();
    return () => {
      stopAudioRef.current();
    };
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => setTextStarted(true), reduceMotion ? 0 : TEXT_START_DELAY);
    return () => window.clearTimeout(t);
  }, [reduceMotion]);

  useEffect(() => {
    if (!textStarted) return;
    const line = BOOT_LINES[typingLine];
    if (!line) return;

    if (line.type === 'gap') {
      const t = setTimeout(() => setTypingLine((l) => l + 1), SECTION_PAUSE);
      return () => clearTimeout(t);
    }

    if (typingPos < typedLen(line)) {
      const step = stepFor(line);
      const t = setTimeout(() => setTypingPos((p) => Math.min(typedLen(line), p + step)), TICK_MS);
      return () => clearTimeout(t);
    }

    if (line.ok && !okLines.includes(typingLine)) {
      const t = setTimeout(() => setOkLines((lines) => [...lines, typingLine]), OK_DELAY);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setTypingLine((l) => l + 1);
      setTypingPos(0);
    }, LINE_GAP);
    return () => clearTimeout(t);
  }, [textStarted, typingLine, typingPos, okLines]);

  useEffect(() => {
    if (!textStarted || typingLine < BOOT_LINES.length) return;
    const t = setTimeout(() => setShowPrompt(true), PROMPT_DELAY);
    return () => clearTimeout(t);
  }, [textStarted, typingLine]);

  useEffect(() => {
    if (!showPrompt || done) return;

    const proceed = () => {
      if (!ready) return;
      stopAudioRef.current();
      setDone(true);
      window.setTimeout(() => onCompleteRef.current(), reduceMotion ? 80 : 450);
    };

    window.addEventListener('keydown', proceed);
    window.addEventListener('click', proceed);
    const auto = window.setInterval(() => {
      if (ready) proceed();
    }, 100);

    return () => {
      window.removeEventListener('keydown', proceed);
      window.removeEventListener('click', proceed);
      window.clearInterval(auto);
    };
  }, [showPrompt, ready, done, reduceMotion]);

  const screenAnim = reduceMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.2 } }
    : {
        initial: { scaleX: 0.02, scaleY: 0.005, opacity: 0, filter: 'brightness(3)' },
        animate: {
          scaleX: [0.02, 0.72, 1.04, 1],
          scaleY: [0.005, 0.018, 0.86, 1],
          opacity: [0, 1, 1, 1],
          filter: ['brightness(5)', 'brightness(3)', 'brightness(1.4)', 'brightness(1)'],
        },
        transition: { duration: 1.15, times: [0, 0.18, 0.62, 1], ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#020202' }}
      aria-label={t('boot.screenLabel', { defaultValue: 'Inicialização' })}
      role="status"
    >
      <div className="crt-room" aria-hidden="true" />

      <motion.div className={`crt-tube ${done ? 'crt-tube-off' : ''}`} {...screenAnim}>
        <div className="crt-glass" aria-hidden="true" />
        <div className="crt-scanlines" aria-hidden="true" />
        <div className="crt-vignette" aria-hidden="true" />
        <div className="crt-noise" aria-hidden="true" />
        <div className="crt-sweep" aria-hidden="true" />

        <motion.div
          className="crt-center-glow"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.2, x: '-50%', y: '-50%' }}
          animate={
            reduceMotion
              ? { opacity: 0.35, scale: 0.85, x: '-50%', y: '-50%' }
              : { opacity: [0, 1, 0.35], scale: [0.15, 1.6, 0.85], x: '-50%', y: '-50%' }
          }
          transition={reduceMotion ? { duration: 0.2 } : { duration: 1.5, times: [0, 0.45, 1], ease: 'easeOut' }}
        />

        <div className="crt-content crt-warp">
          <div className="crt-text-wrap" style={{ fontFamily: MONO_FONT }}>
            {BOOT_LINES.map((line, i) => {
              if (line.type === 'gap') return <div key={i} className="h-2.5 sm:h-3" />;

              const isFullyRevealed = textStarted && i < typingLine;
              const isTyping = textStarted && i === typingLine && typingLine < BOOT_LINES.length;
              const okShown = !!line.ok && okLines.includes(i);
              const visible = isFullyRevealed || isTyping;

              return (
                <p
                  key={i}
                  className={`whitespace-pre leading-relaxed text-white crt-phosphor ${
                    visible ? '' : 'invisible'
                  } text-[10px] sm:text-[13px] md:text-[15px] lg:text-base`}
                >
                  {isTyping ? (
                    <>
                      {line.text.slice(0, Math.min(typingPos, line.text.length))}
                      {'.'.repeat(Math.max(0, Math.min(lineDots(line), typingPos - line.text.length)))}
                      <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                        className="inline-block w-[0.6em] h-[1.15em] bg-white/90 align-text-bottom ml-px"
                        aria-hidden="true"
                      />
                    </>
                  ) : (
                    <>
                      {line.text}
                      {lineDots(line) > 0 && '.'.repeat(lineDots(line))}
                    </>
                  )}

                  {okShown && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.18 }}
                      className="crt-ok inline-block font-semibold"
                    >
                      {' '}[OK]
                    </motion.span>
                  )}
                </p>
              );
            })}

            {showPrompt && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="mt-6 flex items-center gap-1"
              >
                <span className="text-white text-sm sm:text-base crt-phosphor">
                  {t('boot.continue', { defaultValue: 'PRESS ANY KEY TO CONTINUE' })}
                </span>
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
                  className="text-white text-sm sm:text-base"
                  aria-hidden="true"
                >
                  _
                </motion.span>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
