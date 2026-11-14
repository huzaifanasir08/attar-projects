import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  Cpu, 
  Terminal, 
  Target, 
  Compass, 
  Award, 
  CheckCircle2, 
  Sparkles,
  ArrowRight,
  MessageCircle,
  Building,
  HeartHandshake,
  Headphones
} from 'lucide-react';
import TechGridBackground from '../components/TechGridBackground';
import SectionHeading from '../components/SectionHeading';
import AnimatedIcon from '../components/AnimatedIcon';
import { useLanguage } from '../context/LanguageContext';
import { companyData } from '../data/companyData';

export default function AboutPage() {
  const { language, isRTL } = useLanguage();
  const t = companyData[language];

  const milestones = language === 'ur' ? [
    {
      year: "2018",
      title: "آغاز اور لوکل بزنس سافٹ ویئر",
      desc: "Attar Projects نے مقامی ریٹیل اسٹورز اور ہول سیلرز کے لیے آسان کسٹم اکاؤنٹنگ اور انوینٹری سافٹ ویئر بنانے سے آغاز کیا۔"
    },
    {
      year: "2021",
      title: "کلاؤڈ سسٹمز اور موبائل ایپس",
      desc: "سسٹم کو کلاؤڈ پر منتقل کیا اور اینڈرائڈ و آئی او ایس موبائل ایپس کی سہولت شامل کی تاکہ دکاندار کہیں سے بھی اپنے کاروبار پر نظر رکھ سکیں۔"
    },
    {
      year: "2023",
      title: "مقامی اور بین الاقوامی پیمنٹ گیٹ ویز",
      desc: "جاز کیش، ایزی پیسہ، اسٹرائپ اور براہ راست بینک ٹرانسفر کا خودکار نظام شامل کیا تاکہ ہر دکان اور ویب سائٹ فوری رقم وصول کر سکے۔"
    },
    {
      year: "2025",
      title: "AI چیٹ بوٹس اور اسمارٹ آٹومیشن",
      desc: "واٹس ایپ اور ویب سائٹس کے لیے اردو اور انگریزی سمجھنے والے AI چیٹ بوٹس متعارف کرائے جو خودکار سیلز اور سپورٹ فراہم کرتے ہیں۔"
    },
    {
      year: "2026",
      title: "180+ کامیاب سسٹمز اور ہمہ وقت سپورٹ",
      desc: "پاکستان اور بیرون ملک 180 سے زائد کاروباری اداروں، گوداموں اور کمپنیوں کو فعال سسٹمز اور 24/7 سپورٹ کی فراہمی۔"
    }
  ] : [
    {
      year: "2018",
      title: "Founding & Business Solutions",
      desc: "Started by building practical billing, inventory, and accounting software for local retail businesses and distributors."
    },
    {
      year: "2021",
      title: "Cloud & Mobile Apps Expansion",
      desc: "Expanded to cloud-synced databases and mobile apps for Android & iOS, allowing business owners to monitor sales anywhere."
    },
    {
      year: "2023",
      title: "Local & Global Payment Gateways",
      desc: "Integrated seamless multi-rail payments including JazzCash, EasyPaisa, Stripe, and direct bank APIs for automated reconciliation."
    },
    {
      year: "2025",
      title: "AI Chatbots & WhatsApp Automation",
      desc: "Launched custom bilingual AI chatbots fluent in English, Urdu, and Roman Urdu to automate customer support and lead generation."
    },
    {
      year: "2026",
      title: "180+ Active Deployments",
      desc: "Proudly supporting over 180 retail chains, startups, and service enterprises across Pakistan, GCC, and international markets."
    }
  ];

  return (
    <TechGridBackground>
      {/* Hero Header */}
      <section className="pt-36 pb-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(0,229,255,0.15)] mb-6">
            <Cpu size={14} className="text-cyan-400" />
            <span>{isRTL ? 'ہمارے بارے میں' : 'About Attar Projects'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl mx-auto mb-6 leading-tight">
            {isRTL ? (
              <>آپ کے کاروبار کو ڈیجیٹل دور میں <span className="gradient-text">کامیاب بنانے والا پارٹنر</span></>
            ) : (
              <>Your Trusted Partner for <span className="gradient-text">Business Software & AI</span></>
            )}
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed">
            {isRTL 
              ? 'ہم صرف کوڈ نہیں لکھتے، بلکہ آپ کے کاروبار کی ضرورت کو سمجھ کر ایسا سافٹ ویئر بناتے ہیں جو آسان ہو، وقت بچائے اور منافع میں اضافہ کرے۔' 
              : 'We build easy-to-use software that eliminates manual paperwork, speeds up sales, and runs reliably on web, mobile, and desktop.'}
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-14 relative border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 relative">
              <div className="w-12 h-12 rounded-xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-5">
                <Target size={24} />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
                {isRTL ? 'ہمارا مشن' : 'Our Mission'}
              </h2>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {isRTL 
                  ? 'ہر چھوٹے اور بڑے کاروبار کو جدید ٹیکنالوجی، خودکار انوینٹری اور AI سسٹمز سے آراستہ کرنا، تاکہ وہ بغیر کسی تکنیکی پیچیدگی کے اپنے کاروبار کو وسعت دے سکیں۔' 
                  : 'To empower businesses of all sizes with practical, modern software and AI chatbots that simplify everyday operations, secure customer payments, and deliver peace of mind.'}
              </p>
            </div>

            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 relative">
              <div className="w-12 h-12 rounded-xl bg-purple-950/80 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-5">
                <Compass size={24} />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
                {isRTL ? 'ہمارا وژن' : 'Our Vision'}
              </h2>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {isRTL 
                  ? 'پاکستان اور دنیا بھر میں سب سے زیادہ مخلص، مددگار اور قابل بھروسہ سافٹ ویئر کمپنی بننا، جس کے کسٹمر سپورٹ پر ہر کلائنٹ فخر کر سکے۔' 
                  : 'To be the most supportive and trusted technology partner for entrepreneurs and enterprises — celebrated for simple communication, bulletproof security, and endless client support.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our 4 Core Pillars */}
      <section className="py-16 sm:py-20 relative border-t border-slate-800/80 bg-navy-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge={isRTL ? 'ہمارے بنیادی اصول' : 'Our Principles'}
            title={isRTL ? 'ہمارے 4 اہم وعدے' : 'Our 4 Core Commitments'}
            subtitle={
              isRTL 
                ? 'وہ خوبیاں جن کی بنیاد پر کلائنٹس بار بار ہم پر اعتماد کرتے ہیں۔' 
                : 'The standards guiding every solution we design and deliver.'
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="glass-panel p-6 rounded-2xl border border-slate-800">
              <div className="w-11 h-11 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-center text-cyan-400 mb-4">
                <Headphones size={22} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {isRTL ? 'مستقل کسٹمر سپورٹ' : 'Endless Client Care'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isRTL 
                  ? 'ہم پروجیکٹ مکمل ہونے کے بعد غائب نہیں ہوتے۔ ہم 24/7 فون اور واٹس ایپ پر دستیاب رہتے ہیں تاکہ آپ کا کام کبھی نہ رکے۔' 
                  : 'We stay with you long after deployment. Dedicated 24/7 technical help on WhatsApp and phone whenever you need it.'}
              </p>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-slate-800">
              <div className="w-11 h-11 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-center text-emerald-400 mb-4">
                <ShieldCheck size={22} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {isRTL ? 'محفوظ ادائیگیاں' : 'Secured Gateways'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isRTL 
                  ? 'جاز کیش، ایزی پیسہ، اسٹرائپ اور بینک اکاؤنٹس کے ساتھ 100% محفوظ پیمنٹ گیٹ ویز بغیر کسی فراڈ کے خدشے کے۔' 
                  : 'Direct integration with JazzCash, EasyPaisa, Stripe, and credit cards with bank-grade encryption.'}
              </p>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-slate-800">
              <div className="w-11 h-11 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-center text-purple-400 mb-4">
                <HeartHandshake size={22} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {isRTL ? 'مکمل شفافیت' : 'Plain Language'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isRTL 
                  ? 'کوئی چھپی ہوئی فیس یا الجھانے والے معاہدے نہیں۔ جو بات طے ہوگی، اسی معیار پر وقت پر ڈلیوری ہوگی۔' 
                  : 'No confusing tech jargon. Transparent timelines, clear milestones, and realistic pricing.'}
              </p>
            </div>

            <div className="glass-panel p-6 rounded-2xl border border-slate-800">
              <div className="w-11 h-11 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-center text-amber-400 mb-4">
                <Building size={22} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">
                {isRTL ? '100% آپ کی ملکیت' : '100% Code Ownership'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {isRTL 
                  ? 'سافٹ ویئر بننے کے بعد تمام کوڈ، ڈیٹا اور کنٹرول آپ کی ملکیت ہوگا۔ آپ کسی کے محتاج نہیں رہیں گے۔' 
                  : 'You retain complete, exclusive ownership of your code, database, and business assets.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Journey */}
      <section className="py-16 sm:py-20 relative border-t border-slate-800/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge={isRTL ? 'ہمارا سفر' : 'Milestones'}
            title={isRTL ? '2018 سے اب تک کا سفر' : 'Our Growth Story (2018 - 2026)'}
            subtitle={
              isRTL 
                ? 'ایک چھوٹے لوکل سافٹ ویئر سے لے کر 180 سے زائد کمپنیوں کے ڈیجیٹل سسٹم سنبھالنے تک کا سفر۔' 
                : 'From custom inventory tools to scaling full enterprise ERP and bilingual AI solutions.'
            }
          />

          <div className={`relative border-cyan-500/30 space-y-8 sm:space-y-10 ${isRTL ? 'border-r pr-6 sm:pr-8' : 'border-l pl-6 sm:pl-8'}`}>
            {milestones.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* Node indicator */}
                <div className={`absolute top-1.5 w-5 h-5 rounded-full bg-navy-950 border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_10px_rgba(0,229,255,0.6)] ${isRTL ? '-right-[35px] sm:-right-[43px]' : '-left-[35px] sm:-left-[43px]'}`}>
                  <div className="w-2 h-2 rounded-full bg-cyan-400" />
                </div>

                <div className="font-mono text-cyan-400 font-bold text-sm mb-1">
                  {item.year}
                </div>

                <div className="glass-panel p-5 rounded-xl border border-slate-800 group-hover:border-cyan-500/40 transition-colors">
                  <h3 className="text-base sm:text-lg font-bold text-white mb-1.5">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 border-t border-slate-800/80 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            {isRTL ? 'آئیے مل کر آپ کے بزنس کا سافٹ ویئر بنائیں' : 'Let\'s Discuss Your Project Today'}
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm mb-6 max-w-lg mx-auto">
            {isRTL 
              ? 'ہم سے واٹس ایپ پر بات کریں اور اپنی ضروریات کے مطابق ایک تفصیلی اور فری منصوبہ حاصل کریں۔' 
              : 'Message us directly on WhatsApp to get free guidance on pricing, features, and timeline.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full font-bold bg-cyan-400 hover:bg-cyan-300 text-navy-950 transition-all shadow-[0_0_20px_rgba(0,229,255,0.4)] text-sm"
            >
              <span>{isRTL ? 'رابطہ فارم پر جائیں' : 'Send Project Inquiry'}</span>
              <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} />
            </Link>

            <a
              href={`https://wa.me/${t.brand.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md transition-all text-sm"
            >
              <MessageCircle size={17} />
              <span>{t.nav.whatsappBtn}</span>
            </a>
          </div>
        </div>
      </section>
    </TechGridBackground>
  );
}
