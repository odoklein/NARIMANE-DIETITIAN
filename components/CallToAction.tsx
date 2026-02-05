import React from 'react';

const CallToAction: React.FC = () => {
  return (
    <section className="bg-accent py-20 px-4 text-center">
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-white text-3xl md:text-5xl font-black mb-6 leading-tight">
          ابدأ رحلتك المهنية في التغذية الإكلينيكية اليوم
        </h2>
        <p className="text-white/80 text-lg mb-10 font-light">
          استثمارك في نفسك اليوم سيصنع الفرق في حياة مرضاك غداً. المقاعد محدودة لهذه الدفعة.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-primary hover:bg-[#e08940] text-white text-lg font-bold py-4 px-10 rounded-lg shadow-xl transition-transform hover:scale-105">
            سجل الآن - 99 د.ك
          </button>
          <button className="bg-transparent border-2 border-white/20 hover:bg-white/10 text-white text-lg font-medium py-4 px-10 rounded-lg transition-colors">
            تواصل معنا واتساب
          </button>
        </div>
        <p className="text-white/50 text-xs mt-6">
          * ضمان استرجاع الرسوم خلال 14 يوم في حال عدم الرضا
        </p>
      </div>
    </section>
  );
};

export default CallToAction;