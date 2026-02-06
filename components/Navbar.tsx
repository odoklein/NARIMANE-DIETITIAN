import React, { useState } from 'react';
import { Menu, X, Sprout } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { Locale } from '../locales';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t, locale, setLocale } = useLanguage();

  const langButtons: { code: Locale; label: string }[] = [
    { code: 'ar', label: 'العربية' },
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-[#f4f2f1] shadow-sm">
      <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-8 text-primary flex items-center justify-center">
            <Sprout size={32} strokeWidth={2.5} />
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] text-[#171412]">
            {t('nav.siteTitle')}
          </h2>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">{t('nav.home')}</a>
            <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">{t('nav.curriculum')}</a>
            <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">{t('nav.instructor')}</a>
            <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">{t('nav.certificate')}</a>
          </div>
          <div className="flex items-center gap-2">
            {langButtons.map(({ code, label }) => (
              <button
                key={code}
                onClick={() => setLocale(code)}
                className={`px-2.5 py-1 rounded text-sm font-medium transition-colors ${locale === code ? 'bg-primary text-white' : 'text-gray-600 hover:text-primary hover:bg-primary/10'}`}
                title={code === 'ar' ? 'العربية' : code === 'fr' ? 'Français' : 'English'}
              >
                {label}
              </button>
            ))}
          </div>
          <button className="bg-primary hover:bg-primaryHover text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-colors shadow-sm">
            {t('nav.register')}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {langButtons.map(({ code, label }) => (
            <button
              key={code}
              onClick={() => setLocale(code)}
              className={`px-2 py-1 rounded text-xs font-medium ${locale === code ? 'bg-primary text-white' : 'text-gray-600'}`}
            >
              {label}
            </button>
          ))}
          <button
            className="text-[#171412]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 flex flex-col gap-4 shadow-lg absolute w-full">
          <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">{t('nav.home')}</a>
          <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">{t('nav.curriculum')}</a>
          <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">{t('nav.instructor')}</a>
          <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">{t('nav.certificate')}</a>
          <button className="bg-primary hover:bg-primaryHover text-white px-5 py-3 rounded-lg text-sm font-bold transition-colors shadow-sm w-full text-center">
            {t('nav.register')}
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;