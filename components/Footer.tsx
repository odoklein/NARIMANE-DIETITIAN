import React from 'react';
import { Sprout, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
  const { t } = useLanguage();
  return (
    <footer className="bg-[#171412] text-white py-12 px-4 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="text-primary">
              <Sprout size={32} />
            </div>
            <h2 className="text-xl font-bold">{t('nav.siteTitle')}</h2>
          </div>
          <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
            {t('footer.tagline')}
          </p>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4 text-primary">{t('footer.quickLinks')}</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">{t('footer.aboutInstructor')}</a></li>
            <li><a href="#" className="hover:text-white transition-colors">{t('footer.curriculum')}</a></li>
            <li><a href="#" className="hover:text-white transition-colors">{t('footer.faq')}</a></li>
            <li><a href="#" className="hover:text-white transition-colors">{t('footer.privacy')}</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4 text-primary">{t('footer.contact')}</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-center gap-2">
              <Mail size={16} />
              <span>info@clinicalnutrition.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} />
              <span dir="ltr">+965 1234 5678</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} />
              <span>{t('footer.location')}</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-[1200px] mx-auto mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
        <p>{t('footer.copyright')}</p>
      </div>
    </footer>
  );
};

export default Footer;