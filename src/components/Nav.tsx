import { useTranslation } from 'react-i18next';
import { Sun, Moon, Menu, X, Globe, ChevronDown, Home, Briefcase, FolderGit2, Wrench, Award, Languages } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useThemeStore } from '../stores/themeStore';
import i18n from '../i18n';

const languages = [
  { code: 'pt', label: 'PT', name: 'Português' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'es', label: 'ES', name: 'Español' },
];

const navItems = [
  { key: 'home', href: '#hero', icon: Home },
  { key: 'experience', href: '#experience', icon: Briefcase },
  { key: 'portfolio', href: '#projects', icon: FolderGit2 },
  { key: 'skills', href: '#skills', icon: Wrench },
  { key: 'certifications', href: '#certifications', icon: Award },
  { key: 'languages', href: '#languages', icon: Languages },
];

export function Nav() {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useThemeStore();
  const [isOpen, setIsOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(() => {
    if (typeof window === 'undefined') return i18n.language || 'pt';
    return localStorage.getItem('portfolio-lang') || i18n.language || 'pt';
  });
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const navHeight = 64;
      const offset = navHeight + 20;
      let current = 'hero';
      for (const item of navItems) {
        const el = document.querySelector(item.href) as HTMLElement | null;
        if (el && el.offsetTop - offset <= window.scrollY) {
          current = item.href.replace('#', '');
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (isOpen) setIsOpen(false);
    };
    if (isOpen) {
      window.addEventListener('scroll', handleScroll, { once: true });
    }
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const changeLanguage = (langCode: string) => {
    i18n.changeLanguage(langCode);
    setCurrentLang(langCode);
    setLangMenuOpen(false);
    localStorage.setItem('portfolio-lang', langCode);
  };

  useEffect(() => {
    const savedLang = localStorage.getItem('portfolio-lang');
    if (savedLang && savedLang !== i18n.language) {
      i18n.changeLanguage(savedLang);
    }
  }, []);

  const closeMobileMenu = useCallback(() => setIsOpen(false), []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-b border-border/50 shadow-soft"
      role="navigation"
      aria-label={t('acessibilidade.navAria')}
    >
      <div className="section-container relative z-10">
        <div className="flex items-center justify-between h-16">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center justify-center cursor-pointer"
            aria-label={t('acessibilidade.scrollToTop')}
          >
            <img
              src={theme === 'dark' 
                ? '/portfolio-cavalcante/images/navbar/logo-navbar-darkmode.png' 
                : '/portfolio-cavalcante/images/navbar/logo-navbar-lightmode.png'}
              alt="LC"
              width={32}
              height={32}
              loading="lazy"
              className="h-8 w-auto"
            />
          </button>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;
              return (
                <a
                  key={item.key}
                  href={item.href}
                  className={`px-4 py-2 text-sm font-medium rounded-full transition-all ${
                    isActive
                      ? 'text-primary bg-primary/10'
                      : 'text-muted-foreground hover:text-primary hover:bg-secondary/50'
                  }`}
                >
                  {t(`nav.${item.key}`)}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div ref={langMenuRef} className="relative">
              <button
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="flex items-center gap-1 px-3 py-2 rounded-full hover:bg-secondary transition-colors text-sm font-medium"
                aria-label={t('acessibilidade.selectLanguage')}
                aria-haspopup="true"
                aria-expanded={langMenuOpen}
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span className="w-6">{currentLang.toUpperCase()}</span>
                <ChevronDown className={`w-3 h-3 transition-transform ${langMenuOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
              
              {langMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-card border border-border/50 rounded-soft shadow-soft-lg overflow-hidden z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => changeLanguage(lang.code)}
                      className={`w-full px-4 py-3 text-left text-sm hover:bg-secondary/50 transition-colors flex items-center justify-between ${
                        currentLang === lang.code ? 'text-primary font-medium bg-primary/5' : 'text-foreground'
                      }`}
                    >
                      <span>{lang.label}</span>
                      <span className="text-xs text-muted-foreground">{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-lg hover:bg-secondary transition-colors"
              aria-label={t('acessibilidade.toggleTheme')}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Moon className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2.5 rounded-lg hover:bg-secondary transition-colors"
              aria-label={t('acessibilidade.toggleMenu')}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm md:hidden"
              onClick={closeMobileMenu}
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="md:hidden"
            >
              <div className="py-4 px-4 space-y-1 bg-background/95 backdrop-blur-xl border-t border-border/50" id="mobile-menu">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  const sectionId = item.href.replace('#', '');
                  const isActive = activeSection === sectionId;
                  return (
                    <motion.a
                      key={item.key}
                      href={item.href}
                      onClick={closeMobileMenu}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.05, duration: 0.2 }}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-primary/10 text-primary'
                          : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      {t(`nav.${item.key}`)}
                      {isActive && (
                        <motion.div
                          layoutId="mobileActiveIndicator"
                          className="ml-auto w-1.5 h-1.5 rounded-full bg-primary"
                        />
                      )}
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}