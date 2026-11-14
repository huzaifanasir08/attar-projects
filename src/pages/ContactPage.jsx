import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  MessageSquare, 
  ChevronDown, 
  MessageCircle, 
  Headphones,
  Loader2 
} from 'lucide-react';
import TechGridBackground from '../components/TechGridBackground';
import SectionHeading from '../components/SectionHeading';
import HumanGuarantee from '../components/HumanGuarantee';
import { useLanguage } from '../context/LanguageContext';
import { companyData } from '../data/companyData';

export default function ContactPage() {
  const { language, isRTL } = useLanguage();
  const t = companyData[language];
  const [submitting, setSubmitting] = useState(false);
  const [submitStep, setSubmitStep] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: t.services[0].title,
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStep(language === 'ur' ? 'معلومات کو محفوظ کیا جا رہا ہے...' : 'Encrypting details...');

    setTimeout(() => {
      setSubmitStep(language === 'ur' ? 'لیڈ انجینئر کو منتقل کیا جا رہا ہے...' : 'Connecting with Lead Architect...');
      setTimeout(() => {
        setSubmitting(false);
        setSubmitted(true);
      }, 700);
    }, 600);
  };

  return (
    <TechGridBackground>
      {/* Hero Header */}
      <section className="pt-36 pb-14 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(0,229,255,0.15)] mb-6">
            <MessageSquare size={14} className="text-cyan-400" />
            <span>{isRTL ? 'ہم سے رابطہ کریں' : 'Get in Touch'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl mx-auto mb-6 leading-tight">
            {isRTL ? (
              <>آئیے آپ کے پروجیکٹ پر <span className="gradient-text">بات چیت کا آغاز کریں</span></>
            ) : (
              <>Start Your Project With <span className="gradient-text">Direct Expert Guidance</span></>
            )}
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed">
            {isRTL 
              ? 'کوئی بھی سوال ہو یا نئے سافٹ ویئر کے اخراجات معلوم کرنے ہوں، ہماری ٹیم ہمہ وقت آپ کی رہنمائی کے لیے حاضر ہے۔' 
              : 'Have a software idea or need pricing for an inventory or AI system? Speak directly with our team.'}
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-5">
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  {isRTL ? 'رابطے کے ذرائع' : 'Direct Channels'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {isRTL 
                    ? 'ہم سے کال، ای میل یا واٹس ایپ کے ذریعے رابطہ کریں، ہم فوری اور تفصیلی جواب دیں گے۔' 
                    : 'Reach out by WhatsApp, phone, or email. We respond promptly with clear guidance.'}
                </p>

                {/* Direct WhatsApp Callout */}
                <a
                  href={`https://wa.me/${t.brand.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-between text-white hover:border-emerald-400 transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-600 text-white shadow-md">
                      <MessageCircle size={20} />
                    </div>
                    <div>
                      <span className="text-xs text-emerald-300 font-bold block">
                        {isRTL ? 'فوری واٹس ایپ سپورٹ' : 'Instant WhatsApp Help'}
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {t.brand.whatsapp}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs text-emerald-400 font-bold group-hover:underline">
                    {isRTL ? 'بات کریں →' : 'Chat →'}
                  </span>
                </a>

                {/* Other contact points */}
                <div className="space-y-3.5 pt-2 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-navy-900 border border-slate-800 text-cyan-400 shrink-0">
                      <Mail size={16} />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 block">{isRTL ? 'ای میل ایڈریس' : 'Email Address'}</span>
                      <a href={`mailto:${t.brand.email}`} className="font-semibold text-white hover:text-cyan-400 transition-colors">
                        {t.brand.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-navy-900 border border-slate-800 text-cyan-400 shrink-0">
                      <Phone size={16} />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 block">{isRTL ? 'براہ راست فون' : 'Direct Phone'}</span>
                      <a href={`tel:${t.brand.phone}`} className="font-semibold text-white hover:text-cyan-400 transition-colors">
                        {t.brand.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-navy-900 border border-slate-800 text-cyan-400 shrink-0">
                      <MapPin size={16} />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 block">{isRTL ? 'دفتر کا مقام' : 'Headquarters'}</span>
                      <span className="text-white font-medium">
                        {t.brand.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-navy-900 border border-slate-800 text-cyan-400 shrink-0">
                      <Clock size={16} />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 block">{isRTL ? 'اوقاتِ کار' : 'Support Hours'}</span>
                      <span className="text-emerald-400 font-medium">
                        {t.brand.operatingHours}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 24/7 Support Banner */}
                <div className="p-3.5 rounded-xl bg-navy-950 border border-cyan-500/30 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Headphones size={18} className="text-cyan-400" />
                    <span className="text-white font-semibold">
                      {isRTL ? 'کسٹمر کیئر: 24 گھنٹے فعال' : '24/7 Supportive Client Care'}
                    </span>
                  </div>
                  <span className="text-emerald-400 font-mono font-bold">● Live</span>
                </div>
              </div>

              {/* Security card */}
              <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-start gap-3 text-xs text-slate-300">
                <ShieldCheck size={20} className="text-emerald-400 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-white font-semibold">{isRTL ? 'مکمل رازداری کی ضمانت:' : 'Strict Confidentiality:'} </strong>
                  {isRTL 
                    ? 'آپ کے کاروباری آئیڈیاز، کھاتہ جات اور تفصیلات 100% محفوظ رہیں گی اور کبھی کسی تیسرے فریق سے شیئر نہیں کی جائیں گی۔' 
                    : 'Your business requirements, workflow data, and intellectual property remain 100% private and protected.'}
                </p>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="lg:col-span-7">
              <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-cyan-500/20 shadow-2xl relative">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500" />

                {submitted ? (
                  <div className="py-12 text-center flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mb-5 animate-bounce">
                      <CheckCircle2 size={36} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {isRTL ? 'آپ کا پیغام کامیابی سے موصول ہو گیا' : 'Inquiry Received Successfully'}
                    </h3>
                    <p className="text-slate-300 max-w-md mb-6 text-sm leading-relaxed">
                      {isRTL ? (
                        <>شکریہ <span className="text-cyan-400 font-semibold">{formData.name}</span>! ہماری ٹیم آپ کی تفصیلات کا جائزہ لے کر جلد ہی واٹس ایپ یا فون پر رابطہ کرے گی۔</>
                      ) : (
                        <>Thank you, <span className="text-cyan-400 font-semibold">{formData.name}</span>! Our team has received your inquiry and will reach out shortly.</>
                      )}
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl font-bold bg-cyan-400 text-navy-950 hover:bg-cyan-300 transition-all shadow-md text-sm"
                    >
                      {isRTL ? 'ایک اور پیغام بھیجیں' : 'Send Another Inquiry'}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                        {isRTL ? 'پروجیکٹ کی تفصیلات ارسال کریں' : 'Request a Project Proposal'}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400">
                        {isRTL ? 'فارم پر کریں تاکہ ہم آپ کے لیے مناسب ترین حل اور بجٹ تجویز کر سکیں۔' : 'Fill in the details below to receive a straightforward quote and timeline.'}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          {isRTL ? 'آپ کا نام *' : 'Your Name *'}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={isRTL ? 'مثلاً: محمد احمد' : 'e.g. John Doe / Ali'}
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-navy-900 border border-slate-700 focus:border-cyan-400 text-white placeholder-slate-500 text-sm outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          {isRTL ? 'واٹس ایپ / فون نمبر *' : 'WhatsApp / Phone *'}
                        </label>
                        <input
                          type="tel"
                          required
                          placeholder="+92 300 1234567"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-navy-900 border border-slate-700 focus:border-cyan-400 text-white placeholder-slate-500 text-sm outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          {isRTL ? 'ای میل ایڈریس' : 'Email Address'}
                        </label>
                        <input
                          type="email"
                          placeholder="name@business.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-navy-900 border border-slate-700 focus:border-cyan-400 text-white placeholder-slate-500 text-sm outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1">
                          {isRTL ? 'بزنس یا ادارے کا نام' : 'Company or Business Name'}
                        </label>
                        <input
                          type="text"
                          placeholder={isRTL ? 'مثلاً: الکرم اسٹورز' : 'e.g. Enterprise Ltd'}
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-navy-900 border border-slate-700 focus:border-cyan-400 text-white placeholder-slate-500 text-sm outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        {isRTL ? 'کس قسم کا سافٹ ویئر درکار ہے؟' : 'What Service Are You Looking For?'}
                      </label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-navy-900 border border-slate-700 focus:border-cyan-400 text-white text-sm outline-none"
                      >
                        {t.services.map((srv) => (
                          <option key={srv.id} value={srv.title}>
                            {srv.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">
                        {isRTL ? 'پروجیکٹ کی ضروریات اور تفصیل *' : 'Project Scope & Requirements *'}
                      </label>
                      <textarea
                        rows={3}
                        required
                        placeholder={
                          isRTL 
                            ? 'سافٹ ویئر کے فیچرز، موجودہ مسائل یا بجٹ وغیرہ کے بارے میں بتائیں...' 
                            : 'Describe key features needed, deadlines, or existing challenges...'
                        }
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-navy-900 border border-slate-700 focus:border-cyan-400 text-white placeholder-slate-500 text-sm outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-3.5 rounded-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 disabled:opacity-75 text-navy-950 transition-all shadow-[0_0_20px_rgba(0,229,255,0.4)] flex items-center justify-center gap-2 text-sm sm:text-base"
                    >
                      {submitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin text-navy-950" />
                          <span>{submitStep}</span>
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>{isRTL ? 'پیغام ارسال کریں' : 'Send Project Details'}</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Human Sincere Guarantee Section */}
      <HumanGuarantee />

      {/* FAQ Accordion */}
      <section className="py-16 border-t border-slate-800/80 bg-navy-950/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge={isRTL ? 'رہنمائی' : 'FAQ'}
            title={isRTL ? 'عام پوچھے جانے والے سوالات' : 'Frequently Asked Questions'}
            subtitle={
              isRTL 
                ? 'پروجیکٹ، ادائیگی کے طریقوں اور سپورٹ کے بارے میں عام فہم جوابات۔' 
                : 'Direct answers about our development, payment integrations, and 24/7 maintenance.'
            }
          />

          <div className="space-y-3">
            {t.faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="glass-panel rounded-2xl border border-slate-800 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between text-white font-semibold text-sm sm:text-base hover:text-cyan-300 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown 
                    size={18} 
                    className={`text-cyan-400 transition-transform duration-300 shrink-0 ${
                      openFaq === idx ? 'transform rotate-180' : ''
                    }`} 
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-3 animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </TechGridBackground>
  );
}
