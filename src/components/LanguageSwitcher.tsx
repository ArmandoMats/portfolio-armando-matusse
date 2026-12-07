import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../i18n';
import './LanguageSwitcher.css';

interface LanguageSwitcherProps {
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className = '' }) => {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownId = useId();
  const otherLanguage = language === 'pt' ? 'en' : 'pt';

  useEffect(() => {
    if (!open) return;

    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  return (
    <div
      ref={containerRef}
      className={`lang-switcher ${className}`}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.preventDefault();
          setOpen(false);
          buttonRef.current?.focus();
        }
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className="lang-btn"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={dropdownId}
        aria-label={`${t.nav.switchLanguage}: ${language.toUpperCase()}`}
      >
        {language.toUpperCase()}
        <ChevronDown className="lang-chevron" size={14} strokeWidth={2} aria-hidden="true" />
      </button>
      {open && (
        <div id={dropdownId} className="lang-dropdown">
          <button
            type="button"
            className="lang-option"
            lang={otherLanguage}
            onClick={() => {
              setOpen(false);
              buttonRef.current?.focus();
              setLanguage(otherLanguage);
            }}
          >
            <span>{otherLanguage.toUpperCase()}</span>
            <span>{otherLanguage === 'pt' ? 'Português' : 'English'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
