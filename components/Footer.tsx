import React from 'react';
import { Sprout, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#171412] text-white py-12 px-4 border-t border-white/10">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="text-primary">
              <Sprout size={32} />
            </div>
            <h2 className="text-xl font-bold">Clinical Nutrition</h2>
          </div>
          <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
            منصتك الأولى لتعلم التغذية السريرية والطبية بأسلوب عملي واحترافي. نسعى لرفع مستوى الوعي الصحي في الوطن العربي.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4 text-primary">روابط سريعة</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">عن المدرب</a></li>
            <li><a href="#" className="hover:text-white transition-colors">منهج الدورة</a></li>
            <li><a href="#" className="hover:text-white transition-colors">الأسئلة الشائعة</a></li>
            <li><a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4 text-primary">تواصل معنا</h4>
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
              <span>مدينة الكويت، الكويت</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-[1200px] mx-auto mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
        <p>© 2024 Clinical Nutrition Course. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
};

export default Footer;