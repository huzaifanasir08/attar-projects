import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Cpu, 
  CheckCircle2, 
  Building, 
  Database,
  MessageCircle,
  Laptop,
  Smartphone,
  Layers
} from 'lucide-react';
import TechGridBackground from '../components/TechGridBackground';
import SectionHeading from '../components/SectionHeading';
import AnimatedIcon from '../components/AnimatedIcon';
import ContactModal from '../components/ContactModal';
import TypewriterText from '../components/TypewriterText';
import HumanGuarantee from '../components/HumanGuarantee';
import SkeletonCard from '../components/SkeletonCard';
import { useLanguage } from '../context/LanguageContext';
import { companyData } from '../data/companyData';
import { getProjects } from '../data/projects';

export default function HomePage() {
  const { language, isRTL } = useLanguage();
  const t = companyData[language];
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');
  const [isSimulatingLoad, setIsSimulatingLoad] = useState(false);

  const openQuoteModal = (serviceTitle = '') => {
    setSelectedService(serviceTitle);
    setModalOpen(true);
  };

  const handleSimulateRefresh = () => {
    setIsSimulatingLoad(true);
    setTimeout(() => {
      setIsSimulatingLoad(false);
    }, 450);
  };

  return (
    <TechGridBackground>
      {/* =========================================================================
          HERO SECTION
          ========================================================================= */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden">
        {/* Ambient Radial Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] sm:w-[45rem] h-[25rem] sm:h-[35rem] bg-gradient-radial from-cyan-500/20 via-blue-600/10 to-transparent blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Left Column */}
            <div className={`lg:col-span-7 space-y-6 text-center ${isRTL ? 'lg:text-right' : 'lg:text-left'}`}>
              
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-navy-900/90 border border-cyan-500/30 text-xs sm:text-sm font-medium text-cyan-300 shadow-[0_0_20px_rgba(0,229,255,0.15)]">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
                </span>
                <span>
                  {isRTL 
                    ? 'بزنس سافٹ ویئر • AI چیٹ بوٹس • انوینٹری سسٹمز' 
                    : 'Business Software • AI Chatbots • Smart Inventory'}
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.25] sm:leading-[1.15]">
                {isRTL ? (
                  <>ہم بناتے ہیں آپ کے بزنس کے لیے <span className="gradient-text">اسمارٹ سافٹ ویئر</span> اور AI سسٹمز</>
                ) : (
                  <>We Build <span className="gradient-text">Smart Business Software</span>, AI Chatbots & Modern Apps</>
                )}
              </h1>

              {/* Dynamic Typewriter Text */}
              <div className="p-3 sm:p-4 rounded-2xl bg-navy-900/60 border border-slate-800/80 backdrop-blur-md">
                <div className="text-xs text-slate-400 font-mono mb-1">
                  {isRTL ? 'ہماری اہم مہارتیں:' : 'Core Engineering Focus:'}
                </div>
                <TypewriterText />
              </div>

              {/* Subtext */}
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                {t.brand.shortDesc}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <button
                  onClick={() => openQuoteModal()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full font-bold bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-navy-950 transition-all duration-200 shadow-[0_0_25px_rgba(0,229,255,0.4)] hover:shadow-[0_0_35px_rgba(0,229,255,0.6)] transform hover:-translate-y-0.5 text-sm sm:text-base"
                >
                  <Sparkles size={18} />
                  <span>{t.nav.getQuote}</span>
                  <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} />
                </button>

                <a
                  href={`https://wa.me/${t.brand.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all duration-200 shadow-[0_0_20px_rgba(16,185,129,0.3)] text-sm sm:text-base"
                >
                  <MessageCircle size={18} />
                  <span>{t.nav.whatsappBtn}</span>
                </a>
              </div>

              {/* Trust Strip */}
              <div className="pt-5 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-6 text-xs text-slate-300 border-t border-slate-800/80 text-start">
                {t.trustBadges.slice(0, 3).map((badge, idx) => (
                  <div key={idx} className="flex items-start sm:items-center gap-2 max-w-full min-w-0">
                    <CheckCircle2 size={16} className="text-cyan-400 shrink-0" />
                    <span>{badge}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Card: Interactive Solution Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-600/20 rounded-3xl blur-2xl transform rotate-1 scale-95" />

              <div className="relative glass-panel rounded-2xl p-5 sm:p-7 border border-cyan-500/20 shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90" />
                    <span className="ml-2 font-mono text-xs text-slate-400">attar-business-suite</span>
                  </div>
                  <button
                    onClick={handleSimulateRefresh}
                    title="Simulate live health ping"
                    className="text-[11px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30 hover:bg-emerald-900 transition-colors flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>LIVE PING</span>
                  </button>
                </div>

                {/* Simulated Business Features */}
                <div className="space-y-3 text-xs sm:text-sm">
                  
                  {/* Item 1 */}
                  <div className="p-3 rounded-xl bg-navy-950/90 border border-slate-800 flex items-center justify-between group hover:border-cyan-500/30 transition-colors">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-cyan-950/80 text-cyan-400">
                        <Building size={16} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-xs sm:text-sm">
                          {isRTL ? 'بزنس مینجمنٹ و ERP' : 'Business ERP & Invoicing'}
                        </h4>
                        <span className="text-[11px] text-slate-400">
                          {isRTL ? 'خودکار بلنگ، کھاتے اور منافع کی رپورٹ' : 'Auto PDF Invoices & Profit Reports'}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 whitespace-nowrap ms-2 text-cyan-400 font-mono text-xs">Ready</span>
                  </div>

                  {/* Item 2 */}
                  <div className="p-3 rounded-xl bg-navy-950/90 border border-slate-800 flex items-center justify-between group hover:border-purple-500/30 transition-colors">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-purple-950/80 text-purple-400">
                        <Cpu size={16} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-xs sm:text-sm">
                          {isRTL ? 'واٹس ایپ AI چیٹ بوٹ' : 'WhatsApp & Web AI Bot'}
                        </h4>
                        <span className="text-[11px] text-slate-400">
                          {isRTL ? 'اردو اور انگلش میں 24 گھنٹے آرڈرز وصولی' : '24/7 Orders & Instant Support'}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 whitespace-nowrap ms-2 text-purple-400 font-mono text-xs">24/7</span>
                  </div>

                  {/* Item 3 */}
                  <div className="p-3 rounded-xl bg-navy-950/90 border border-slate-800 flex items-center justify-between group hover:border-emerald-500/30 transition-colors">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-lg bg-emerald-950/80 text-emerald-400">
                        <Database size={16} />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-xs sm:text-sm">
                          {isRTL ? 'اسمارٹ انوینٹری اور POS' : 'Smart Inventory & POS'}
                        </h4>
                        <span className="text-[11px] text-slate-400">
                          {isRTL ? 'بارکوڈ بلنگ اور آف لائن موڈ' : 'Barcode Scanning & Offline Mode'}
                        </span>
                      </div>
                    </div>
                    <span className="shrink-0 whitespace-nowrap ms-2 text-emerald-400 font-mono text-xs">Offline OK</span>
                  </div>

                  {/* Device Platforms Strip */}
                  <div className="p-3 rounded-xl bg-navy-900/60 border border-slate-800/80 flex items-center justify-between text-xs text-slate-300">
                    <span className="font-semibold text-slate-400">
                      {isRTL ? 'تمام اسکرینز پر دستیاب:' : 'Cross-Platform:'}
                    </span>
                    <div className="flex items-center gap-3 text-cyan-300 font-mono text-[11px]">
                      <span className="flex items-center gap-1"><Smartphone size={13} /> Mobile</span>
                      <span className="flex items-center gap-1"><Laptop size={13} /> Desktop</span>
                      <span className="flex items-center gap-1"><Layers size={13} /> Web</span>
                    </div>
                  </div>
                </div>

                {/* Floating pill */}
                <div className="mt-4 p-2.5 rounded-xl bg-navy-950 border border-cyan-500/30 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <ShieldCheck size={16} className="text-emerald-400" />
                    <span>{isRTL ? 'محفوظ ادائیگیاں: جاز کیش، ایزی پیسہ، اسٹرائپ' : 'JazzCash • EasyPaisa • Stripe • Cards'}</span>
                  </div>
                  <span className="text-cyan-400 font-bold text-[11px]">100% Safe</span>
                </div>
              </div>
            </div>

          </div>

          {/* Stats Bar */}
          <div className="mt-14 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {t.stats.map((stat, idx) => (
              <div 
                key={idx}
                className="glass-panel p-4 sm:p-6 rounded-2xl border border-slate-800/80 text-center hover:border-cyan-500/40 transition-all duration-300"
              >
                <div className="text-2xl sm:text-4xl font-extrabold text-white font-mono text-cyan-400">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          HUMAN TOUCH & SINCERE PERSONAL GUARANTEE
          ========================================================================= */}
      <HumanGuarantee />

      {/* =========================================================================
          WHY CHOOSE US (Clear, simple advantages)
          ========================================================================= */}
      <section className="py-16 sm:py-24 relative border-t border-slate-800/80 bg-navy-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge={isRTL ? 'ہمارا طریقہ کار' : 'Why Work With Us'}
            title={isRTL ? 'ہم آپ کے کاروبار کو کیسے آسان بناتے ہیں' : 'Built for Your Business Success'}
            subtitle={
              isRTL 
                ? 'کوئی مشکل اصطلاحات نہیں۔ سیدھا، شفاف اور پائیدار کام جو آپ کے کاروبار کے تقاضوں کو پورا کرے۔' 
                : 'Clear communication, supportive client care, and reliable software designed to generate real business growth.'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.whyChooseUs.map((item, idx) => {
              const icons = ["Terminal", "ShieldCheck", "Zap", "Layers"];
              const colors = ["cyan", "emerald", "amber", "blue"];
              return (
                <div 
                  key={idx}
                  className="glass-panel p-6 rounded-2xl border border-slate-800/80 hover:border-cyan-500/30 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-center mb-4 group-hover:border-cyan-500/40 group-hover:bg-cyan-950/40 transition-colors">
                      <AnimatedIcon name={icons[idx]} size={22} variant={colors[idx]} />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          CORE SERVICES SECTION (Summary Cards with Skeleton Loader simulation)
          ========================================================================= */}
      <section className="py-16 sm:py-24 relative border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge={isRTL ? 'ہماری خدمات' : 'Our Solutions'}
            title={isRTL ? 'کاروباری سسٹمز، AI چیٹ بوٹس اور ایپس' : 'Everything Your Business Needs to Scale'}
            subtitle={
              isRTL 
                ? 'دکان کی انوینٹری سے لے کر مکمل کمپنی ERP اور واٹس ایپ AI بوٹ تک — سب ایک چھت تلے۔' 
                : 'From smart inventory and point-of-sale to full enterprise ERP, WhatsApp AI bots, and custom applications.'
            }
          />

          {isSimulatingLoad ? (
            <SkeletonCard type="service" count={6} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {t.services.slice(0, 6).map((service) => (
                <div
                  key={service.id}
                  className="glass-panel glass-panel-hover p-6 sm:p-8 rounded-2xl border border-slate-800/80 relative flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-center group-hover:border-cyan-400/50 group-hover:bg-cyan-950/40 transition-all">
                        <AnimatedIcon name={service.icon} size={24} variant="cyan" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-mono uppercase bg-slate-900 text-cyan-300 border border-slate-800">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-5">
                      {service.shortDesc}
                    </p>

                    <ul className="space-y-1.5 mb-6">
                      {service.features.slice(0, 3).map((feat, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                          <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    <Link
                      to={`/services#${service.id}`}
                      className="font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                    >
                      <span>{isRTL ? 'تفصیلات دیکھیں' : 'View Full Details'}</span>
                      <ArrowRight size={13} className={isRTL ? 'rotate-180' : ''} />
                    </Link>

                    <button
                      onClick={() => openQuoteModal(service.title)}
                      className="text-slate-400 hover:text-white transition-colors font-medium"
                    >
                      {isRTL ? 'کوٹیشن لیں →' : 'Get Quote →'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-10 sm:mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold bg-navy-900 hover:bg-slate-800 text-white border border-cyan-500/30 hover:border-cyan-400 transition-all shadow-[0_0_20px_rgba(0,229,255,0.15)] text-sm"
            >
              <span>{isRTL ? 'تمام خدمات اور پیکیجز دیکھیں' : 'Explore All 8 Solutions & Deliverables'}</span>
              <ArrowRight size={16} className={`text-cyan-400 ${isRTL ? 'rotate-180' : ''}`} />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FEATURED PROJECTS SECTION
          ========================================================================= */}
      <section className="py-16 sm:py-24 relative border-t border-slate-800/80 bg-navy-950/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge={isRTL ? 'ہمارے پروجیکٹس' : 'Case Studies'}
            title={isRTL ? 'کامیاب پروجیکٹس جن پر ہمیں فخر ہے' : 'Real Projects, Real Business Impact'}
            subtitle={
              isRTL 
                ? 'ہمارے بنائے ہوئے حقیقی سسٹمز دیکھیں۔ کسی بھی پروجیکٹ کو کھول کر اس کی اسکرینز دیکھیں یا لائیو پریویو آزمائیں۔' 
                : 'Real systems we designed and shipped. Open any project to explore its screens, or try the live preview.'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {getProjects(language).slice(0, 3).map((project) => (
              <div 
                key={project.id}
                className="glass-panel glass-panel-hover rounded-2xl border border-slate-800/80 overflow-hidden flex flex-col group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent" />
                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-navy-950/90 border border-cyan-500/40 text-cyan-300 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-400 mb-4 line-clamp-2">
                      {project.summary}
                    </p>

                    <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-navy-900/80 border border-slate-800 mb-4">
                      {project.impact.slice(0, 2).map((imp, ii) => (
                        <div key={ii}>
                          <span className="text-xs font-bold text-cyan-400 block font-mono">{imp.value}</span>
                          <span className="text-[10px] text-slate-400">{imp.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {project.tags.slice(0, 3).map((tag, ti) => (
                        <span key={ti} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    to={`/projects/${project.id}`}
                    className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-cyan-400 hover:text-cyan-300"
                  >
                    <span>{isRTL ? 'پورا کیس اسٹڈی پڑھیں' : 'Read Full Case Study'}</span>
                    <ArrowRight size={13} className={isRTL ? 'rotate-180' : ''} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 sm:mt-12 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 underline underline-offset-8"
            >
              <span>{isRTL ? 'تمام پورٹ فولیو پروجیکٹس اور اسکرینز دیکھیں' : 'View All Projects & Completed Applications'}</span>
              <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FAQ ACCORDION SECTION
          ========================================================================= */}
      <section className="py-16 sm:py-20 relative border-t border-slate-800/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge={isRTL ? 'عام سوالات' : 'FAQ'}
            title={isRTL ? 'اکثر پوچھے جانے والے سوالات' : 'Frequently Asked Questions'}
            subtitle={
              isRTL 
                ? 'پروجیکٹ کے آغاز، ادائیگی کے طریقوں اور سپورٹ سے متعلق آسان جوابات۔' 
                : 'Simple answers about our pricing, timelines, payment rails, and 24/7 client care.'
            }
          />

          <div className="space-y-4">
            {t.faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="glass-panel p-5 sm:p-6 rounded-2xl border border-slate-800/80 text-left"
              >
                <h4 className="text-sm sm:text-base font-bold text-white mb-2 flex items-center gap-2">
                  <span className="text-cyan-400">Q:</span>
                  <span>{faq.q}</span>
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-6 border-l-2 border-cyan-500/30">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          BOTTOM CTA
          ========================================================================= */}
      <section className="py-16 sm:py-24 relative border-t border-slate-800/80 overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="glass-panel-glow p-8 sm:p-12 rounded-3xl border border-cyan-500/30">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-4">
              {isRTL ? 'کیا آپ اپنے کاروبار کے لیے سافٹ ویئر بنوانا چاہتے ہیں؟' : 'Ready to Build or Upgrade Your Business Software?'}
            </h2>

            <p className="text-slate-300 max-w-xl mx-auto text-sm sm:text-base mb-8 leading-relaxed">
              {isRTL 
                ? 'ہمارے ساتھ ایک مفت مشاورتی گفتگو شیڈول کریں۔ ہم آپ کے کاروبار کو سمجھ کر بہترین حل تجویز کریں گے۔' 
                : 'Speak directly with our team. We will analyze your workflow and propose an easy, budget-friendly software solution.'}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                onClick={() => openQuoteModal()}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full font-bold bg-cyan-400 hover:bg-cyan-300 text-navy-950 shadow-[0_0_25px_rgba(0,229,255,0.4)] transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <span>{t.nav.getQuote}</span>
                <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} />
              </button>

              <a
                href={`https://wa.me/${t.brand.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md transition-all flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <MessageCircle size={18} />
                <span>{t.nav.whatsappBtn}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Modal */}
      <ContactModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        preselectedService={selectedService} 
      />
    </TechGridBackground>
  );
}
