import React from 'react';
import { CheckCircle, Briefcase, Award, BookOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Instructor: React.FC = () => {
  const { t, isRtl } = useLanguage();
  const textAlign = isRtl ? 'md:text-right' : 'md:text-left';
  const itemsAlign = isRtl ? 'md:items-start' : 'md:items-end';

  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-[960px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-secondary text-3xl font-bold mb-4">{t('instructor.title')}</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        
        <div className="bg-background-light rounded-2xl p-8 md:p-12 border border-[#e4e0dd] shadow-sm">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <div className="relative shrink-0">
              <div 
                className="w-40 h-40 rounded-full bg-cover bg-center border-4 border-white shadow-lg"
                style={{ backgroundImage: 'url("/instructor-narimane.jpg")' }}
              ></div>
              <div className={`absolute bottom-0 ${isRtl ? 'right-0' : 'left-0'} bg-primary text-white rounded-full p-1.5 border-4 border-white`}>
                <CheckCircle size={20} className="fill-white text-primary" />
              </div>
            </div>

            <div className={`text-center ${textAlign} flex-1`}>
              <h3 className="text-2xl font-bold text-[#171412] mb-2">{t('instructor.name')}</h3>
              <p className="text-primary font-medium text-lg mb-4">{t('instructor.role')}</p>
              <p className="text-[#5c4a3d] mb-8 leading-relaxed">
                {t('instructor.bio')}
              </p>
              
              <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 ${isRtl ? '' : 'sm:place-items-end'}`}>
                <div className={`flex flex-col items-center ${itemsAlign} p-4 bg-white rounded-lg border border-gray-100`}>
                  <BookOpen size={28} className="text-primary mb-2" />
                  <span className="font-bold text-xl text-[#171412]">{t('instructor.years')}</span>
                  <span className="text-sm text-gray-500">{t('instructor.yearsLabel')}</span>
                </div>
                
                <div className={`flex flex-col items-center ${itemsAlign} p-4 bg-white rounded-lg border border-gray-100`}>
                  <Briefcase size={28} className="text-primary mb-2" />
                  <span className="font-bold text-xl text-[#171412]">{t('instructor.manager')}</span>
                  <span className="text-sm text-gray-500">{t('instructor.managerLabel')}</span>
                </div>
                
                <div className={`flex flex-col items-center ${itemsAlign} p-4 bg-white rounded-lg border border-gray-100`}>
                  <Award size={28} className="text-primary mb-2" />
                  <span className="font-bold text-xl text-[#171412]">{t('instructor.cert')}</span>
                  <span className="text-sm text-gray-500">{t('instructor.certLabel')}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Instructor;