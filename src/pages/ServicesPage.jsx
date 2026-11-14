import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Search,
  MessageCircle,
  Building,
  Database,
  Cpu,
  Terminal,
  Layout,
  ShieldCheck,
  Zap,
  Smartphone,
  Laptop
} from 'lucide-react';
import TechGridBackground from '../components/TechGridBackground';
import SectionHeading from '../components/SectionHeading';
import AnimatedIcon from '../components/AnimatedIcon';
import ContactModal from '../components/ContactModal';
import { useLanguage } from '../context/LanguageContext';
import { companyData } from '../data/companyData';

export default function ServicesPage() {
  const { language, isRTL } = useLanguage();
  const t = companyData[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [activeServiceModal, setActiveServiceModal] = useState('');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location.hash]);

  const filteredServices = t.services.filter((service) => {
    const q = searchQuery.toLowerCase();
    return (
      service.title.toLowerCase().includes(q) ||
      service.shortDesc.toLowerCase().includes(q) ||
      service.category.toLowerCase().includes(q)
    );
  });

  const openQuoteForService = (title) => {
    setActiveServiceModal(title);
    setModalOpen(true);
  };

  const deliverySteps = language === 'ur' ? [
    {
      num: "01",
      title: "آپ کے بزنس کو سمجھنا",
      desc: "ہم آپ کی دکان، کمپنی یا اسٹارٹ اپ کے معمولات، ضروریات اور بجٹ کو تفصیل سے سمجھتے ہیں۔"
    },
    {
      num: "02",
      title: "آسان سسٹم کا خاکہ (ڈیزائن)",
      desc: "ہم آپ کو اسکرینز کا ابتدائی ڈیزائن اور روڈ میپ دکھاتے ہیں تاکہ آپ مطمئن ہوں کہ کیا بن رہا ہے۔"
    },
    {
      num: "03",
      title: "تیز رفتار ڈیولپمنٹ",
      desc: "ہفتہ وار بنیاد پر آپ کو لائیو پروگریس دکھائی جاتی ہے تاکہ آپ کے فیڈ بیک کے مطابق تبدیلیاں کی جا سکیں۔"
    },
    {
      num: "04",
      title: "ٹیسٹنگ اور عملے کی ٹریننگ",
      desc: "ہم سسٹم کی مکمل جانچ کرتے ہیں اور آپ کے عملے کو آسان ویڈیو رہنمائی اور ٹریننگ فراہم کرتے ہیں۔"
    },
    {
      num: "05",
      title: "لائیو لانچ اور پیمنٹ کنکشن",
      desc: "سسٹم کو کلاؤڈ پر لائیو کر کے جاز کیش، ایزی پیسہ یا بینک کے گیٹ ویز جوڑ دیے جاتے ہیں۔"
    },
    {
      num: "06",
      title: "مستقل اور ہمہ وقت سپورٹ",
      desc: "24 گھنٹے واٹس ایپ اور فون پر مکمل تکنیکی مدد اور روزانہ ڈیٹا بیک اپ کی یقین دہانی۔"
    }
  ] : [
    {
      num: "01",
      title: "Understanding Your Business",
      desc: "We discuss your workflow, daily bottlenecks, customer needs, and budget in plain, simple terms."
    },
    {
      num: "02",
      title: "System Design & Screens Preview",
      desc: "We show you wireframe mockups and screens so you can approve exactly how your software will look."
    },
    {
      num: "03",
      title: "Rapid Sprints & Live Demos",
      desc: "We build your app in transparent milestones, sharing regular live staging demos for your feedback."
    },
    {
      num: "04",
      title: "Quality Testing & Staff Training",
      desc: "We rigorously test for bugs and provide free, hands-on video tutorials and training for your staff."
    },
    {
      num: "05",
      title: "Launch & Payment Gateway Setup",
      desc: "We deploy to secure servers and connect payment gateways (JazzCash, EasyPaisa, Stripe, Cards)."
    },
    {
      num: "06",
      title: "Endless 24/7 Client Support",
      desc: "We stand beside you with ongoing phone/WhatsApp support, daily cloud backups, and feature upgrades."
    }
  ];

  return (
    <TechGridBackground>
      {/* Services Hero */}
      <section className="pt-36 pb-14 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(0,229,255,0.15)] mb-6">
            <Layers size={14} className="text-cyan-400" />
            <span>{isRTL ? 'ہماری تمام خدمات' : 'Our Full Solutions'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl mx-auto mb-6 leading-tight">
            {isRTL ? (
              <>آپ کے کاروبار کو تیز اور آسان بنانے والے <span className="gradient-text">سافٹ ویئر اور AI سسٹمز</span></>
            ) : (
              <>Custom Business Software, <span className="gradient-text">AI & Mobile Applications</span></>
            )}
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
            {isRTL 
              ? 'انوینٹری، بزنس مینجمنٹ، واٹس ایپ AI چیٹ بوٹ، موبائل و ڈیسک ٹاپ ایپس، اور محفوظ پیمنٹ گیٹ ویز کا مکمل حل۔' 
              : 'Complete custom software development backed by local & international payment gateways and endless 24/7 client care.'}
          </p>

          {/* Search Box */}
          <div className="max-w-xl mx-auto relative">
            <Search className={`absolute top-1/2 -translate-y-1/2 text-slate-400 ${isRTL ? 'right-4' : 'left-4'}`} size={18} />
            <input
              type="text"
              placeholder={isRTL ? 'سروس یا سسٹم تلاش کریں (مثلاً: انوینٹری، AI چیٹ بوٹ، پیمنٹ)...' : 'Search solutions (e.g. Inventory, Chatbot, POS, Invoicing)...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full py-3.5 rounded-2xl bg-navy-900/90 border border-slate-700 focus:border-cyan-400 text-white placeholder-slate-400 text-sm outline-none backdrop-blur-md shadow-lg ${isRTL ? 'pr-11 pl-4' : 'pl-11 pr-4'}`}
            />
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="glass-panel rounded-3xl p-6 sm:p-10 border border-slate-800 relative scroll-mt-28 group"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Overview Column */}
                <div className="lg:col-span-8 space-y-5">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-navy-900 border border-slate-800 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(0,229,255,0.15)] group-hover:border-cyan-400/40 transition-colors shrink-0">
                      <AnimatedIcon name={service.icon} size={28} variant="cyan" />
                    </div>
                    <div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                        {service.badge}
                      </span>
                      <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white mt-1">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {service.details}
                  </p>

                  {/* Features List */}
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-3">
                      {isRTL ? 'اس سسٹم کی اہم خصوصیات:' : 'What You Get With This System:'}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.features.map((feat, fi) => (
                        <div key={fi} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Supported Platforms */}
                  <div className="flex flex-wrap items-center gap-2 pt-2">
                    <span className="text-xs text-slate-400 font-mono">
                      {isRTL ? 'پلیٹ فارمز:' : 'Platforms:'}
                    </span>
                    {service.platforms.map((plat, pi) => (
                      <span key={pi} className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 text-cyan-300 border border-slate-800">
                        {plat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Action Card */}
                <div className="lg:col-span-4 bg-navy-950/80 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
                  <h3 className="text-base font-bold text-white">
                    {isRTL ? 'اس سروس کے بارے میں رابطہ کریں' : 'Request Pricing & Demo'}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isRTL 
                      ? 'ہم آپ کی ضرورت کے مطابق ڈیمو پیش کریں گے اور مناسب بجٹ پلان تیار کر کے دیں گے۔' 
                      : 'Get a free, custom estimate and live prototype demonstration for your business.'}
                  </p>

                  <div className="space-y-2.5 text-xs text-slate-300 border-y border-slate-800/80 py-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400">{isRTL ? 'ڈیلیوری وقت:' : 'Timeline:'}</span>
                      <span className="text-white font-mono font-semibold">{isRTL ? '2 سے 4 ہفتے' : '2 - 4 Weeks'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">{isRTL ? 'سپورٹ:' : 'Support:'}</span>
                      <span className="text-emerald-400 font-mono font-semibold">{isRTL ? '24/7 لائیو' : '24/7 Ongoing'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">{isRTL ? 'ملکیت:' : 'Ownership:'}</span>
                      <span className="text-cyan-400 font-mono font-semibold">100% {isRTL ? 'آپ کی' : 'Client Owned'}</span>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <button
                      onClick={() => openQuoteForService(service.title)}
                      className="w-full py-3 rounded-xl font-bold bg-cyan-400 hover:bg-cyan-300 text-navy-950 transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)] flex items-center justify-center gap-2 text-xs sm:text-sm"
                    >
                      <Sparkles size={16} />
                      <span>{isRTL ? 'کوٹیشن اور معلومات لیں' : 'Get Quote & Consultation'}</span>
                    </button>

                    <a
                      href={`https://wa.me/${t.brand.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                        language === 'ur' ? `السلام علیکم! مجھے ${service.title} کے بارے میں رہنمائی چاہیے۔` : `Hi, I am interested in ${service.title}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 rounded-xl font-bold bg-emerald-600/90 hover:bg-emerald-500 text-white transition-all flex items-center justify-center gap-2 text-xs"
                    >
                      <MessageCircle size={15} />
                      <span>{isRTL ? 'واٹس ایپ پر پوچھیں' : 'Ask on WhatsApp'}</span>
                    </a>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6 Step Delivery Protocol */}
      <section className="py-16 sm:py-24 relative border-t border-slate-800/80 bg-navy-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge={isRTL ? 'کام کرنے کا طریقہ' : 'Simple Process'}
            title={isRTL ? 'آسان 6 مراحل میں مکمل ڈیلیوری' : 'How We Deliver Your Project in 6 Easy Steps'}
            subtitle={
              isRTL 
                ? 'پہلے دن سے لے کر آخری لانچ اور ٹریننگ تک سب کچھ شفاف اور آسان رہے گا۔' 
                : 'From the first chat to launch, training, and 24/7 care — transparent and straightforward.'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deliverySteps.map((step, idx) => (
              <div 
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all group"
              >
                <div className="text-3xl font-extrabold font-mono text-cyan-400 mb-2">
                  {step.num}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Modal */}
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preselectedService={activeServiceModal}
      />
    </TechGridBackground>
  );
}
