import React from 'react';
import { FlaskConical, Clock, Library } from 'lucide-react';

const FeatureCard: React.FC<{ 
  icon: React.ReactNode; 
  title: string; 
  description: string;
}> = ({ icon, title, description }) => (
  <div className="bg-card-bg p-8 rounded-xl relative overflow-hidden group hover:shadow-lg transition-shadow">
    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
    <div className="relative z-10">
      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center mb-6 text-secondary shadow-sm">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-secondary mb-3">{title}</h3>
      <p className="text-[#5c4a3d] text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

const Features: React.FC = () => {
  return (
    <section className="bg-warm-bg py-16 px-4">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard 
            icon={<FlaskConical size={24} />}
            title="عملي مقابل نظري"
            description="نركز على التطبيق العملي للحالات المرضية الحقيقية بدلاً من الاكتفاء بالسرد النظري المجرد."
          />
          <FeatureCard 
            icon={<Clock size={24} />}
            title="تحديثات علمية"
            description="المحتوى محدث وفق آخر توصيات المنظمات الصحية العالمية لعام 2024."
          />
          <FeatureCard 
            icon={<Library size={24} />}
            title="مصادر ومراجع"
            description="مكتبة شاملة من النماذج والجداول الغذائية الجاهزة للاستخدام في عيادتك فوراً."
          />
        </div>
      </div>
    </section>
  );
};

export default Features;