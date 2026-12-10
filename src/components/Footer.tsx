import { BookOpen, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useConsentStore } from '../stores/consentStore';

export function Footer() {
  const { t } = useTranslation();
  const requestPolicy = useConsentStore((s) => s.requestPolicy);

  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/cavalcante-Lucas',
      icon: Linkedin
    },
    {
      name: 'GitHub',
      url: 'https://github.com/cavalcanteprofissional',
      icon: Github
    },
    {
      name: 'Lattes',
      url: 'https://lattes.cnpq.br/7686247677030579',
      icon: BookOpen
    },
    {
      name: 'Email',
      url: 'mailto:cavalcanteprofissional@outlook.com',
      icon: Mail
    },
    {
      name: 'WhatsApp',
      url: `https://wa.me/5585996859051?text=${encodeURIComponent(t('cta.whatsappMsg'))}`,
      icon: Phone
    },
  ];
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-xl border-t border-border/30 py-3">
      <div className="section-container">
        <div className="flex items-center justify-center gap-3">
          {socialLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-secondary/30 hover:bg-gradient-blue hover:text-white transition-all group shadow-sm hover:shadow-soft"
                title={link.name}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
              </a>
            );
          })}
        </div>
        <div className="flex items-center justify-center gap-2 mt-2">
          <button
            type="button"
            onClick={requestPolicy}
            className="text-[10px] sm:text-[11px] text-white/50 hover:text-primary transition-colors underline underline-offset-2"
          >
            {t('footer.privacy')}
          </button>
          <span className="text-[10px] sm:text-[11px] text-white/40" aria-hidden="true">
            ·
          </span>
          <span className="text-[10px] sm:text-[11px] text-white/40">
            © {new Date().getFullYear()} · {t('footer.rights')}
          </span>
        </div>
      </div>
    </footer>
  );
}
