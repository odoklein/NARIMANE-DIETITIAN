import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Certificate: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="bg-white py-16 px-4 border-t border-gray-100">
      <div className="max-w-[960px] mx-auto text-center">
        <h2 className="text-[#171412] text-3xl font-bold mb-4">{t('certificate.title')}</h2>
        <p className="text-[#5c4a3d] mb-10">{t('certificate.desc')}</p>
        
        <div className="relative bg-warm-bg p-8 md:p-12 rounded-xl shadow-inner border border-[#e4e0dd] max-w-2xl mx-auto">
          <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-[#823919] opacity-30"></div>
          <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-[#823919] opacity-30"></div>
          
          <div className="flex flex-col items-center gap-6">
            <div 
              className="bg-center bg-no-repeat bg-contain h-64 w-full max-w-md mx-auto shadow-2xl transform rotate-1 border-8 border-white"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDk41-qzPm6sgHhUtaWZJCU7NxtTjvRfTXO7tAO2QgJnFWaB1JWRdpI60rxv3i1NwsTGW4YNScauU9z8hNjq6GjfHUcwQmPUXMFdPAEYvm6-XUfA8DjO8zhn5P2X2WAyUIOGjmlBJTLe6LtDMbUYWmWxRZrJSwXYRsUjcxB-uoF5al4bRRlMRrd1f8A-ZNaQd3L3FjPlnDH9T-eRqX8EklaFp3X2-TtT0m78a8cvLqY8v8Zpj3J2C4cgsQOXyDa0xkO5pq3WuUsmOVf")' }}
              aria-label="Certificate Preview"
            ></div>
            
            <div className="mt-4">
              <h3 className="text-xl font-bold text-secondary mb-2">{t('certificate.name')}</h3>
              <p className="text-sm text-gray-600">{t('certificate.note')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificate;