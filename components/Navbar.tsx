import React, { useState } from 'react';
import { Menu, X, Sprout } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-white border-b border-[#f4f2f1] shadow-sm">
      <div className="max-w-[1200px] mx-auto px-4 md:px-10 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="size-8 text-primary flex items-center justify-center">
            <Sprout size={32} strokeWidth={2.5} />
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-[-0.015em] text-[#171412]">
            Clinical Nutrition
          </h2>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-6">
            <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">الرئيسية</a>
            <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">المنهج</a>
            <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">المدرب</a>
            <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">الشهادة</a>
          </div>
          <button className="bg-primary hover:bg-primaryHover text-white px-5 py-2.5 rounded-lg text-sm font-bold transition-colors shadow-sm">
            سجل الآن
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-[#171412]"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 p-4 flex flex-col gap-4 shadow-lg absolute w-full">
          <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">الرئيسية</a>
          <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">المنهج</a>
          <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">المدرب</a>
          <a href="#" className="text-[#171412] text-sm font-medium hover:text-primary transition-colors">الشهادة</a>
          <button className="bg-primary hover:bg-primaryHover text-white px-5 py-3 rounded-lg text-sm font-bold transition-colors shadow-sm w-full text-center">
            سجل الآن
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;