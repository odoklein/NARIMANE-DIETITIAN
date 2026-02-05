import React from 'react';
import { CheckCircle, Briefcase, GraduationCap, Award, BookOpen } from 'lucide-react';

const Instructor: React.FC = () => {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-[960px] mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-secondary text-3xl font-bold mb-4">المدرب والخبير</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>
        
        <div className="bg-background-light rounded-2xl p-8 md:p-12 border border-[#e4e0dd] shadow-sm">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            
            <div className="relative shrink-0">
              <div 
                className="w-40 h-40 rounded-full bg-cover bg-center border-4 border-white shadow-lg"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAoQulD4YuQVG0cVuC8tKm90EtVEAYj5LPP5SD0XQkfZXwcOFida85j-nxMrRHlCjjWmoxedE54VPt1biZi9s_AFC6KMtmvipBaxO1RtUy3yLCUqoMhbFvQfMvBLweedYCzGO5CNbqG7-wOPKz3gpFto1oR1npx4Ml6Z00ws8Uq4QAtrLnETVp2oZFv3fyUg7zwIZLTp5HAiDS9rRhycFtBedJt9-jYKgLPawOcu_0SsY3zmPoWDt2Qo7_GwvoUO1eY2lhp4WPIfOjC")' }}
              ></div>
              <div className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-1.5 border-4 border-white">
                <CheckCircle size={20} className="fill-white text-primary" />
              </div>
            </div>

            <div className="text-center md:text-right flex-1">
              <h3 className="text-2xl font-bold text-[#171412] mb-2">أ. أحمد الصالح</h3>
              <p className="text-primary font-medium text-lg mb-4">مدير شركة تغذية رائدة في الكويت</p>
              <p className="text-[#5c4a3d] mb-8 leading-relaxed">
                خبير متخصص في التغذية السريرية والرياضية، يقدم خلاصة تجاربه العملية من واقع العيادات والمراكز المتخصصة، وليس مجرد نظريات أكاديمية.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex flex-col items-center md:items-start p-4 bg-white rounded-lg border border-gray-100">
                  <BookOpen size={28} className="text-primary mb-2" />
                  <span className="font-bold text-xl text-[#171412]">+6 سنوات</span>
                  <span className="text-sm text-gray-500">خبرة عملية</span>
                </div>
                
                <div className="flex flex-col items-center md:items-start p-4 bg-white rounded-lg border border-gray-100">
                  <Briefcase size={28} className="text-primary mb-2" />
                  <span className="font-bold text-xl text-[#171412]">مدير شركة</span>
                  <span className="text-sm text-gray-500">تغذية علاجية</span>
                </div>
                
                <div className="flex flex-col items-center md:items-start p-4 bg-white rounded-lg border border-gray-100">
                  <Award size={28} className="text-primary mb-2" />
                  <span className="font-bold text-xl text-[#171412]">شهادة</span>
                  <span className="text-sm text-gray-500">معتمدة دولياً</span>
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