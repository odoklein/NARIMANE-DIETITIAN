import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const CallToAction: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="bg-accent py-20 px-4 text-center">
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-white text-3xl md:text-5xl font-black mb-6 leading-tight">
          {t('cta.title')}
        </h2>
        <p className="text-white/80 text-lg mb-10 font-light">
          {t('cta.subtitle')}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-primary hover:bg-[#e08940] text-white text-lg font-bold py-4 px-10 rounded-lg shadow-xl transition-transform hover:scale-105">
            {t('cta.register')}
          </button>
          <button className="bg-transparent border-2 border-white/20 hover:bg-white/10 text-white text-lg font-medium py-4 px-10 rounded-lg transition-colors">
            {t('cta.whatsapp')}
          </button>
        </div>
        <p className="text-white/50 text-xs mt-6">
          {t('cta.guarantee')}
        </p>
      </div>
    </section>
  );
};

export default CallToAction;