import React from 'react';
import { Stethoscope, Pill, Trophy, Infinity as InfinityIcon, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const AudienceItem: React.FC<{
  icon: React.ReactNode;
  text: string;
  bgColor: string;
  iconColor: string;
}> = ({ icon, text, bgColor, iconColor }) => (
  <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
    <div className={`${bgColor} ${iconColor} p-2 rounded-lg`}>
      {icon}
    </div>
    <span className="text-lg font-medium text-[#171412]">{text}</span>
  </div>
);

const OutcomeItem: React.FC<{ text: string }> = ({ text }) => (
  <li className="flex items-start gap-3">
    <CheckCircle2 size={20} className="text-green-500 mt-0.5 shrink-0" />
    <span className="text-[#5c4a3d]">{text}</span>
  </li>
);

const Audience: React.FC = () => {
  const { t } = useLanguage();
  return (
    <section className="bg-background-light py-16 px-4">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row gap-12">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-[#171412] mb-8 border-b-2 border-primary/20 pb-4 inline-block">
            {t('audience.title')}
          </h3>
          <div className="space-y-6">
            <AudienceItem 
              icon={<Stethoscope size={24} />}
              text={t('audience.doctors')}
              bgColor="bg-blue-100"
              iconColor="text-blue-600"
            />
            <AudienceItem 
              icon={<Pill size={24} />}
              text={t('audience.pharmacists')}
              bgColor="bg-green-100"
              iconColor="text-green-600"
            />
            <AudienceItem 
              icon={<Trophy size={24} />}
              text={t('audience.coaches')}
              bgColor="bg-orange-100"
              iconColor="text-orange-600"
            />
            
            <div className="mt-6 flex items-center gap-2 text-primary bg-primary/5 p-3 rounded border border-primary/20 w-fit">
              <InfinityIcon size={20} />
              <span className="text-sm font-bold">{t('audience.noLimit')}</span>
            </div>
          </div>
        </div>

        <div className="flex-1 bg-white rounded-2xl p-8 border border-gray-200 shadow-lg">
          <h3 className="text-2xl font-bold text-[#171412] mb-6">{t('audience.outcomesTitle')}</h3>
          <ul className="space-y-4">
            <OutcomeItem text={t('audience.outcome1')} />
            <OutcomeItem text={t('audience.outcome2')} />
            <OutcomeItem text={t('audience.outcome3')} />
            <OutcomeItem text={t('audience.outcome4')} />
            <OutcomeItem text={t('audience.outcome5')} />
          </ul>
          <div className="mt-8">
            <button className="w-full bg-secondary hover:bg-[#6a2e14] text-white py-3 rounded-lg font-bold transition-colors shadow-sm">
              {t('audience.ctaCurriculum')}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Audience;