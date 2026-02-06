import React from 'react';
import { BadgeCheck, Users, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Hero: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const textAlign = isRtl ? 'text-right' : 'text-left';
  const selfAlign = isRtl ? 'self-start' : 'self-end';

  return (
    <section className="bg-warm-bg py-12 md:py-20 px-4">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className={`order-2 md:order-1 flex flex-col gap-6 ${textAlign}`}>
          <div className={`inline-flex ${selfAlign} items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold`}>
            <BadgeCheck size={18} />
            <span>{t('hero.badge')}</span>
          </div>
          
          <h1 className="text-secondary text-4xl md:text-5xl lg:text-6xl font-black leading-[1.2] tracking-tight">
            {t('hero.title')}
          </h1>
          
          <p className="text-[#5c4a3d] text-lg md:text-xl leading-relaxed max-w-xl">
            {t('hero.subtitle')}
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-primary hover:bg-primaryHover text-white px-8 py-3.5 rounded-lg text-base font-bold shadow-lg transition-transform hover:-translate-y-0.5">
              {t('hero.ctaBook')}
            </button>
            <button className="bg-white text-secondary border border-secondary/20 hover:bg-gray-50 px-8 py-3.5 rounded-lg text-base font-bold transition-colors">
              {t('hero.ctaBrochure')}
            </button>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-[#837467] mt-4">
            <div className="flex items-center gap-1">
              <Users size={18} className="text-primary" />
              <span>{t('hero.graduates')}</span>
            </div>
            <div className="w-1 h-1 bg-[#837467] rounded-full"></div>
            <div className="flex items-center gap-1">
              <Star size={18} className="text-primary fill-primary" />
              <span>{t('hero.rating')}</span>
            </div>
          </div>
        </div>

        {/* Image Content */}
        <div className="order-1 md:order-2 relative">
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-card-bg rounded-full opacity-60 blur-xl"></div>
          <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-full opacity-60 blur-xl"></div>
          <div 
            className="w-full aspect-[4/3] bg-cover bg-center rounded-2xl shadow-2xl relative z-10"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCR_NPca27FR1G4EwCXkH-XKB7kw9LzLvJGU5t-WVSFpduN0iFG4Y8XRdF2pVJhl7KLsTmZ-P-BnnYq8Gs9q-3nI1lh-WBJaKLqHyifPzn6NSaMbfj4AXS0yetP9o-X_FnFxhURrKa9CCXDsrHlWNX2l4DysymgUeequgrt3DcSNUklz5kum4LFiPGTr5VApxiB4ZdeqLA8CryIonLitGXrNzlD5wIuYsrPrAwd5BXb8gUPh0_QBRUGtVgC6v1EbhUnYZ7AkxD-lmWC")' }}
            aria-label="Medical professional reviewing nutrition chart on tablet"
          ></div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;