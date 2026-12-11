import { useState, useEffect, lazy, Suspense, type ComponentProps } from 'react';
import { useTranslation } from 'react-i18next';
import { Linkedin, Github, FileText, ChevronDown, MessageCircle } from 'lucide-react';
import { useThemeStore } from '../stores/themeStore';
import { useBootStore } from '../stores/bootStore';
import { QuoteModal } from './QuoteModal';

const ProfileLight = lazy(() => import('./ProfileLight').then((m) => ({ default: m.ProfileLight })));

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return isDesktop;
}

function SafeProfileLight(props: ComponentProps<typeof ProfileLight>) {
  const { width = 352, height = 384, className = '' } = props;
  return (
    <Suspense
      fallback={
        <div className={`relative ${className}`} style={{ width, height }}>
          <img
            src={props.src}
            alt={props.alt}
            width={width}
            height={height}
            loading="eager"
            className="glow-hover w-full h-full object-cover rounded-2xl"
          />
        </div>
      }
    >
      <ProfileLight {...props} />
    </Suspense>
  );
}

interface PhotoProps {
  active: boolean;
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

function Photo({ active, src, alt, width, height, className = '' }: PhotoProps) {
  const booted = useBootStore((s) => s.booted);
  // Só carrega o motor 3D (typegpu + modelo) depois do boot, e apenas na instância visível.
  if (active && booted) {
    return (
      <SafeProfileLight src={src} alt={alt} width={width} height={height} className={className} />
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading="lazy"
      className={`glow-hover w-full h-full object-cover rounded-2xl ${className}`}
    />
  );
}

export function Hero() {
  const { t } = useTranslation();
  const { theme } = useThemeStore();
  const isDesktop = useIsDesktop();
  const [bioOpen, setBioOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const heroButtons = (
    <div className="grid grid-cols-1 gap-y-6 justify-items-center md:justify-items-start">
      <button
        type="button"
        onClick={() => setQuoteOpen(true)}
        className="w-full max-w-xs md:max-w-md inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-medium bg-primary text-primary-foreground text-xs hover:bg-primary/90 transition-all cta-glow"
      >
        <FileText className="w-4 h-4" aria-hidden="true" />
        {t('quote.requestCta')}
      </button>
      <div className="w-full max-w-xs md:max-w-md flex items-center justify-between gap-2">
        <a
          href={t('contact.linkedin')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="inline-flex items-center justify-center gap-1.5 w-11 h-11 md:w-auto md:h-auto md:px-3 md:py-3 rounded-full border-2 border-border hover:border-primary/50 bg-card/80 backdrop-blur-sm text-muted-foreground hover:text-primary md:text-[10px] lg:text-xs font-medium whitespace-nowrap transition-all"
        >
          <Linkedin className="w-4 h-4 md:w-3.5 md:h-3.5" aria-hidden="true" />
          <span className="hidden md:inline">LinkedIn</span>
        </a>
        <a
          href={`https://wa.me/5585996859051?text=${encodeURIComponent(t('cta.whatsappMsg'))}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="inline-flex items-center justify-center gap-1.5 w-11 h-11 md:w-auto md:h-auto md:px-3 md:py-3 rounded-full border-2 border-border hover:border-primary/50 bg-card/80 backdrop-blur-sm text-muted-foreground hover:text-primary md:text-[10px] lg:text-xs font-medium whitespace-nowrap transition-all"
        >
          <MessageCircle className="w-4 h-4 md:w-3.5 md:h-3.5" aria-hidden="true" />
          <span className="hidden md:inline">WhatsApp</span>
        </a>
        <a
          href={t('contact.github')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="inline-flex items-center justify-center gap-1.5 w-11 h-11 md:w-auto md:h-auto md:px-3 md:py-3 rounded-full border-2 border-border hover:border-primary/50 bg-card/80 backdrop-blur-sm text-muted-foreground hover:text-primary md:text-[10px] lg:text-xs font-medium whitespace-nowrap transition-all"
        >
          <Github className="w-4 h-4 md:w-3.5 md:h-3.5" aria-hidden="true" />
          <span className="hidden md:inline">GitHub</span>
        </a>
        <a
          href={t('hero.resume')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('buttons.resume')}
          className="inline-flex items-center justify-center gap-1.5 w-11 h-11 md:w-auto md:h-auto md:px-3 md:py-3 rounded-full border-2 border-border hover:border-primary/50 bg-card/80 backdrop-blur-sm text-muted-foreground hover:text-primary md:text-[10px] lg:text-xs font-medium whitespace-nowrap transition-all"
        >
          <FileText className="w-4 h-4 md:w-3.5 md:h-3.5" aria-hidden="true" />
          <span className="hidden md:inline">{t('buttons.resume')}</span>
        </a>
      </div>
    </div>
  );

  return (
    <section
      id="hero"
      className="min-h-screen pt-20 md:pt-24 pb-16 flex items-center relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-blue-light dark:bg-gradient-blue-dark opacity-50" />
      <img
        src="/portfolio-cavalcante/images/map/fortaleza-blueprint.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none opacity-10 dark:opacity-5"
      />
      <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-40 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />

      <div className="section-container relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center md:text-left">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" aria-hidden="true"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary"></span>
                </span>
                {t('availability.label')}
              </div>
            </div>

            <div className="md:hidden">
              <div className="relative w-48 h-48 mx-auto">
                <a
                  href={t('contact.github')}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="glow-hover group relative block w-full h-full rounded-2xl"
                >
                  <Photo
                    active={!isDesktop}
                    src="/portfolio-cavalcante/images/profile/foto-perfil.webp"
                    alt="Lucas Cavalcante"
                    width={192}
                    height={192}
                    className="w-full h-full"
                  />
                  <div className="absolute inset-0 rounded-2xl bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <Github className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                  </div>
                </a>
                <div className="absolute -bottom-5 -right-5 w-16 h-16 rounded-full flex items-center justify-center pointer-events-none">
                  <img
                    src={theme === 'dark'
                      ? '/portfolio-cavalcante/images/navbar/logo-navbar-darkmode.png'
                      : '/portfolio-cavalcante/images/navbar/logo-navbar-lightmode.png'}
                    alt="LC"
                    width={56}
                    height={56}
                    loading="lazy"
                    className="w-14 h-14"
                  />
                </div>
              </div>
            </div>

            <h1
              className={`text-4xl lg:text-6xl font-bold ${theme === 'dark' ? 'text-white' : 'text-gradient-blue'}`}
            >
              {t('hero.name')}
            </h1>

            <button
              type="button"
              aria-expanded={bioOpen}
              aria-controls="hero-bio"
              onClick={() => setBioOpen((v) => !v)}
              className={`md:hidden inline-flex items-center gap-2 text-xl font-medium transition-colors duration-300 ${
                bioOpen ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <span>{t('hero.title')}</span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 transition-transform duration-300 ${bioOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <div
              id="hero-bio"
              className={`md:hidden overflow-hidden transition-all duration-300 ${bioOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
            >
              <p className="text-muted-foreground text-base leading-relaxed mt-3 text-center">
                {t('hero.description')}
              </p>
            </div>

            <div className="md:hidden mt-4">
              {heroButtons}
            </div>

            <p className="hidden md:block text-lg text-muted-foreground font-medium md:whitespace-nowrap">
              {t('hero.title')}
            </p>

            <p className="hidden md:block text-muted-foreground text-lg max-w-2xl text-left">
              {t('hero.description')}
            </p>

            <div className="hidden md:block">
              {heroButtons}
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="relative w-64 h-64 md:w-[22rem] md:h-[22rem] mx-auto">
              <a
                href={t('contact.github')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="block w-full h-full rounded-2xl"
              >
                <Photo
                  active={isDesktop}
                  src="/portfolio-cavalcante/images/profile/foto-perfil.webp"
                  alt="Lucas Cavalcante"
                  width={352}
                  height={352}
                  className="w-full h-full"
                />
              </a>
              <div
                className="absolute -bottom-5 -right-5 w-16 h-16 lg:-bottom-6 lg:-right-6 lg:w-[4.5rem] lg:h-[4.5rem] rounded-full flex items-center justify-center pointer-events-none"
              >
                <img
                  src={theme === 'dark'
                    ? '/portfolio-cavalcante/images/navbar/logo-navbar-darkmode.png'
                    : '/portfolio-cavalcante/images/navbar/logo-navbar-lightmode.png'}
                  alt="LC"
                  width={72}
                  height={72}
                  loading="lazy"
                  className="w-14 h-14 lg:w-16 lg:h-16"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </section>
  );
}
