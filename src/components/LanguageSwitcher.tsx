import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../i18n';
import './LanguageSwitcher.css';

interface LanguageSwitcherProps {
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className = '' }) => {
  const { language, triggerLanguageWarp, isWarping, t } = useLanguage();

  return (
    <div
      className={`lang-switcher ${isWarping ? 'warping' : ''} ${className}`}
      role="group"
      aria-label={t.nav.switchLanguage}
    >
      <Globe size={13} className={`lang-icon ${isWarping ? 'spinning' : ''}`} aria-hidden="true" />
      <button
        type="button"
        disabled={isWarping}
        className={`lang-btn ${language === 'pt' ? 'active' : ''}`}
        onClick={() => triggerLanguageWarp('pt')}
        aria-pressed={language === 'pt'}
        aria-label="Português"
      >
        PT
      </button>
      <span className="lang-divider" aria-hidden="true">/</span>
      <button
        type="button"
        disabled={isWarping}
        className={`lang-btn ${language === 'en' ? 'active' : ''}`}
        onClick={() => triggerLanguageWarp('en')}
        aria-pressed={language === 'en'}
        aria-label="English"
      >
        EN
      </button>
    </div>
  );
};
