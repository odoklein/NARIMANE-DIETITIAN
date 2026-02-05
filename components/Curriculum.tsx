import React from 'react';
import { Dumbbell, Baby, HeartPulse, Flower2, Stethoscope, Scale } from 'lucide-react';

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
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-wider uppercase text-sm">محتوى الدورة</span>
          <h2 className="text-[#171412] text-3xl md:text-4xl font-bold mt-2">ماذا ستتعلم في هذا البرنامج؟</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Topic 
            icon={<Dumbbell size={24} />}
            title="تغذية الرياضيين"
            description="تصميم البرامج الغذائية للرياضيين، المكملات، وزيادة الأداء البدني."
          />
          <Topic 
            icon={<Baby size={24} />}
            title="طب الأطفال والتغذية"
            description="أساسيات نمو الطفل، التعامل مع السمنة لدى الأطفال، وحالات سوء التغذية."
          />
          <Topic 
            icon={<HeartPulse size={24} />}
            title="الأمراض المزمنة"
            description="إدارة السكري، الضغط، الكوليسترول، وأمراض الكلى غذائياً."
          />
          <Topic 
            icon={<Flower2 size={24} />}
            title="صحة المرأة والحامل"
            description="التغذية خلال الحمل، الرضاعة، وتكيس المبايض."
          />
          <Topic 
            icon={<Stethoscope size={24} />}
            title="الجهاز الهضمي"
            description="القولون العصبي، حساسية الطعام، ومشاكل الهضم الشائعة."
          />
          <Topic 
            icon={<Scale size={24} />}
            title="إدارة الوزن"
            description="استراتيجيات نزول الوزن، ثبات الوزن، والتعامل النفسي مع العميل."
          />
        </div>
      </div>
    </section>
  );
};

export default Curriculum;