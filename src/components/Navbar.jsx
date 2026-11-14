import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Cpu, 
  Menu, 
  X, 
  ArrowUpRight, 
  Sparkles,
  Globe,
  MessageCircle
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { companyData } from '../data/companyData';
import ContactModal from './ContactModal';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();
  const { language, toggleLanguage, isRTL } = useLanguage();
  const t = companyData[language];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { label: t.nav.home, path: '/' },
    { label: t.nav.about, path: '/about' },
    { label: t.nav.services, path: '/services' },
    { label: t.nav.projects, path: '/projects' },
    { label: t.nav.contact, path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-navy-950/90 backdrop-blur-xl border-b border-cyan-500/15 shadow-[0_10px_30px_rgba(0,0,0,0.5)] py-3'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <Link to="/" className="group flex items-center gap-3">
              <div className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-purple-600/20 border border-cyan-400/40 p-2 text-cyan-400 shadow-[0_0_20px_rgba(0,229,255,0.25)] group-hover:border-cyan-400 transition-all">
                <Cpu className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse-slow" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping opacity-75" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-extrabold tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                  {isRTL ? (
                    <span>عطار <span className="text-cyan-400 font-light">پروجیکٹس</span></span>
                  ) : (
                    <span>ATTAR <span className="text-cyan-400 font-light">PROJECTS</span></span>
                  )}
                </span>
                <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400">
                  {isRTL ? 'بزنس سافٹ ویئر اور AI سسٹمز' : 'Business Software & AI Solutions'}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-navy-900/60 border border-slate-800/80 rounded-full px-4 py-1.5 backdrop-blur-md shadow-inner">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                      active
                        ? 'text-cyan-300 bg-cyan-950/80 border border-cyan-500/30 shadow-[0_0_15px_rgba(0,229,255,0.15)]'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action buttons */}
            <div className="flex items-center gap-2.5 sm:gap-4">
              
              {/* Language Switcher Pill (English / اردو) */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-navy-900/90 border border-cyan-500/30 text-xs font-bold text-cyan-300 hover:border-cyan-400 hover:bg-cyan-950/50 transition-all shadow-sm"
                title={language === 'en' ? 'اردو میں دیکھیں' : 'Switch to English'}
              >
                <Globe size={14} className="text-cyan-400 animate-spin-slow" />
                <span>{language === 'en' ? '🇵🇰 اردو' : '🇬🇧 English'}</span>
              </button>

              {/* Status pill (Desktop) */}
              <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono">{t.nav.onlineStatus}</span>
              </div>

              {/* Start Project CTA Button (Desktop) */}
              <button
                onClick={() => setIsModalOpen(true)}
                className="hidden md:inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-bold bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-navy-950 transition-all duration-200 shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_25px_rgba(0,229,255,0.5)] transform hover:-translate-y-0.5"
              >
                <span>{t.nav.getQuote}</span>
                <ArrowUpRight size={16} className={`transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${isRTL ? 'rotate-180' : ''}`} />
              </button>

              {/* Mobile Hamburger Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl bg-navy-900/90 border border-slate-800 text-slate-300 hover:text-white focus:outline-none lg:hidden"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 px-4 pt-3 pb-6 bg-navy-950/98 backdrop-blur-2xl border-b border-cyan-500/20 shadow-2xl animate-fadeIn">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      active
                        ? 'bg-cyan-950/80 border border-cyan-500/30 text-cyan-300'
                        : 'text-slate-300 hover:text-white hover:bg-navy-900/80'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={16} className={`${active ? 'text-cyan-400' : 'text-slate-500'} ${isRTL ? 'rotate-180' : ''}`} />
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-slate-800 mt-2 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsModalOpen(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold bg-cyan-400 text-navy-950 shadow-[0_0_20px_rgba(0,229,255,0.3)] text-sm"
                >
                  <Sparkles size={16} />
                  <span>{t.nav.getQuote}</span>
                </button>

                <a
                  href={`https://wa.me/${t.brand.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md text-sm transition-all"
                >
                  <MessageCircle size={16} />
                  <span>{t.nav.whatsappBtn}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Quote / Architecture Consultation Modal */}
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
