import React from 'react';
import { Dumbbell, Baby, HeartPulse, Flower2, Stethoscope, Scale } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Topic: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
}> = ({ icon, title, description }) => (
  <div className="flex gap-4 items-start p-4 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-100">
    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
      {icon}
    </div>
    <div>
      <h4 className="text-lg font-bold text-[#171412] mb-2">{title}</h4>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
  </div>
);

const Curriculum: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm">{t('curriculum.label')}</span>
          <h2 className="text-[#171412] text-3xl md:text-4xl font-bold mt-2">{t('curriculum.title')}</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Topic 
            icon={<Dumbbell size={24} />}
            title={t('curriculum.sports')}
            description={t('curriculum.sportsDesc')}
          />
          <Topic 
            icon={<Baby size={24} />}
            title={t('curriculum.pediatric')}
            description={t('curriculum.pediatricDesc')}
          />
          <Topic 
            icon={<HeartPulse size={24} />}
            title={t('curriculum.chronic')}
            description={t('curriculum.chronicDesc')}
          />
          <Topic 
            icon={<Flower2 size={24} />}
            title={t('curriculum.women')}
            description={t('curriculum.womenDesc')}
          />
          <Topic 
            icon={<Stethoscope size={24} />}
            title={t('curriculum.digestive')}
            description={t('curriculum.digestiveDesc')}
          />
          <Topic 
            icon={<Scale size={24} />}
            title={t('curriculum.weight')}
            description={t('curriculum.weightDesc')}
          />
        </div>
      </div>
    </section>
  );
};

export default Curriculum;