import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Cpu, 
  Mail, 
  Phone, 
  MapPin, 
  ShieldCheck, 
  MessageCircle,
  CreditCard,
  Heart
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { companyData } from '../data/companyData';

export default function Footer() {
  const { language, isRTL } = useLanguage();
  const t = companyData[language];

  return (
    <footer className="relative bg-navy-950 border-t border-slate-800/80 pt-16 pb-12 overflow-hidden text-slate-400">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-cyan-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-400/40 text-cyan-400 shadow-[0_0_20px_rgba(0,229,255,0.2)]">
                <Cpu className="w-5 h-5 animate-pulse-slow" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                ATTAR <span className="text-cyan-400 font-light">PROJECTS</span>
              </span>
            </Link>
            
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {t.brand.shortDesc}
            </p>

            {/* Direct Contact details */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2.5 text-slate-300">
                <MapPin size={15} className="text-cyan-400 shrink-0" />
                <span>{t.brand.location}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Mail size={15} className="text-cyan-400 shrink-0" />
                <a href={`mailto:${t.brand.email}`} className="hover:text-cyan-300 transition-colors">
                  {t.brand.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Phone size={15} className="text-cyan-400 shrink-0" />
                <a href={`tel:${t.brand.phone}`} className="hover:text-cyan-300 transition-colors">
                  {t.brand.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-emerald-400">
                <MessageCircle size={15} className="shrink-0" />
                <a 
                  href={`https://wa.me/${t.brand.whatsapp.replace(/[^0-9]/g, '')}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:underline font-semibold"
                >
                  {isRTL ? 'واٹس ایپ پر ڈائریکٹ رابطہ کریں' : 'Direct WhatsApp Support Available'}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-white mb-4">
              {isRTL ? 'صفحات' : 'Company'}
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-cyan-400 transition-colors">{t.nav.home}</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-cyan-400 transition-colors">{t.nav.about}</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-cyan-400 transition-colors">{t.nav.services}</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-cyan-400 transition-colors">{t.nav.projects}</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-cyan-400 transition-colors">{t.nav.contact}</Link>
              </li>
            </ul>
          </div>

          {/* Key Solutions */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-white mb-4">
              {isRTL ? 'اہم خدمات' : 'Core Solutions'}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {t.services.slice(0, 5).map((srv) => (
                <li key={srv.id}>
                  <Link 
                    to={`/services#${srv.id}`} 
                    className="hover:text-cyan-400 transition-colors line-clamp-1"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Payment Gateways & Trust */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-white mb-4">
              {isRTL ? 'محفوظ ادائیگیاں' : 'Payment Gateways'}
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              {isRTL 
                ? 'مقامی اور بین الاقوامی پیمنٹس کی محفوظ سہولت:' 
                : 'Secured multi-rail payments for local & global clients:'}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {['JazzCash', 'EasyPaisa', 'Bank Transfer', 'Stripe', 'PayPal', 'Visa / Mastercard'].map((method, idx) => (
                <span 
                  key={idx}
                  className="px-2.5 py-1 rounded text-[11px] font-mono bg-navy-900 border border-slate-800 text-slate-300"
                >
                  {method}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs text-emerald-400 pt-2 border-t border-slate-800">
              <ShieldCheck size={16} />
              <span>{isRTL ? '256-Bit محفوظ انکرپشن' : '256-Bit SSL Encrypted'}</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Attar Projects. {isRTL ? 'تمام حقوق محفوظ ہیں۔' : 'All rights reserved.'}</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {isRTL ? 'سپورٹ ٹیم آن لائن ہے' : 'Endless Client Support Active'}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
