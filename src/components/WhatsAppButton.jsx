import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { companyData } from '../data/companyData';

export default function WhatsAppButton() {
  const { language, isRTL } = useLanguage();
  const brand = companyData[language].brand;
  const label = language === 'ur' ? 'واٹس ایپ پر فوری رابطہ کریں' : 'Chat on WhatsApp';

  return (
    <aside
      aria-label="Direct WhatsApp Support"
      className={`fixed bottom-4 sm:bottom-6 ${isRTL ? 'left-4 sm:left-6' : 'right-4 sm:right-6'} z-50 flex items-center group`}
    >
      <a
        href={`https://wa.me/${brand.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
          language === 'ur' 
            ? 'السلام علیکم! میں Attar Projects سے اپنے نئے پروجیکٹ کے بارے میں رہنمائی لینا چاہتا ہوں۔' 
            : 'Hi Attar Projects, I would like to discuss a project with your team.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center gap-2 sm:gap-2.5 px-3.5 py-3 sm:px-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-[0_4px_25px_rgba(16,185,129,0.5)] hover:shadow-[0_6px_30px_rgba(16,185,129,0.7)] transition-all transform hover:-translate-y-1"
        aria-label="Contact us on WhatsApp"
      >
        <span className="relative hidden sm:flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
        <MessageCircle size={22} className="animate-pulse" />
        <span className="hidden sm:inline-block font-bold text-sm tracking-wide">
          {label}
        </span>
      </a>
    </aside>
  );
}

