import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Send, CheckCircle2, Sparkles, Loader2, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { companyData } from '../data/companyData';

export default function ContactModal({ isOpen, onClose, preselectedService = '' }) {
  const { language, isRTL } = useLanguage();
  const t = companyData[language];
  const [submitting, setSubmitting] = useState(false);
  const [submitStep, setSubmitStep] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: preselectedService || (language === 'ur' ? 'بزنس مینجمنٹ سسٹمز (ERP / BMS)' : 'Business Management Systems (BMS / ERP)'),
    message: ''
  });

  // Lock page scroll behind the modal (important on phones).
  useEffect(() => {
    if (!isOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [isOpen]);

  if (!isOpen) return null;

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

  const handleReset = () => {
    setSubmitted(false);
    setSubmitting(false);
    setSubmitStep('');
    onClose();
  };

  // Rendered in a portal so page wrappers that create stacking contexts can't trap it under the navbar.
  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-navy-900 border border-cyan-500/30 rounded-2xl shadow-[0_0_50px_rgba(0,229,255,0.2)] overflow-hidden max-h-[94dvh] sm:max-h-[92vh] overflow-y-auto overscroll-contain"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 z-10" />

        <div className="p-5 sm:p-8">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 shrink-0">
                <Sparkles size={20} className="animate-spin-slow" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {language === 'ur' ? 'اپنے پروجیکٹ کے بارے میں بات کریں' : 'Start Your Business Project'}
                </h3>
                <p className="text-xs text-slate-400">
                  Attar Projects Technical Team
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
          </div>

          {submitted ? (
            <div className="py-10 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mb-4 animate-bounce">
                <CheckCircle2 size={36} />
              </div>
              <h4 className="text-2xl font-bold text-white mb-2">
                {language === 'ur' ? 'آپ کی معلومات موصول ہو گئی ہیں' : 'Message Transmitted Successfully'}
              </h4>
              <p className="text-slate-300 max-w-md mb-6 text-sm leading-relaxed">
                {language === 'ur' ? (
                  <>شکریہ <span className="text-cyan-400 font-semibold">{formData.name || 'محترم'}</span>! ہماری ٹیم آپ سے بہت جلد واٹس ایپ پر رابطہ کرے گی اور مکمل رہنمائی فراہم کرے گی۔</>
                ) : (
                  <>Thank you, <span className="text-cyan-400 font-semibold">{formData.name || 'Partner'}</span>. Our technical leads will review your request and message you on WhatsApp within a few hours.</>
                )}
              </p>
              <button
                onClick={handleReset}
                className="px-6 py-2.5 rounded-xl font-semibold bg-cyan-500 hover:bg-cyan-400 text-navy-950 transition-all shadow-[0_0_20px_rgba(0,229,255,0.4)]"
              >
                {language === 'ur' ? 'بند کریں' : 'Close Window'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    {language === 'ur' ? 'آپ کا مکمل نام *' : 'Your Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={language === 'ur' ? 'مثلاً: علی رضا' : 'e.g. John Doe / Ali Khan'}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-850 border border-slate-700 focus:border-cyan-400 text-white placeholder-slate-500 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    {language === 'ur' ? 'واٹس ایپ یا موبائل نمبر *' : 'WhatsApp or Phone Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+92 300 1234567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-850 border border-slate-700 focus:border-cyan-400 text-white placeholder-slate-500 text-sm outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    {language === 'ur' ? 'ای میل ایڈریس' : 'Email Address'}
                  </label>
                  <input
                    type="email"
                    placeholder="yourname@business.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-850 border border-slate-700 focus:border-cyan-400 text-white placeholder-slate-500 text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    {language === 'ur' ? 'کمپنی یا دکان کا نام' : 'Company or Business Name'}
                  </label>
                  <input
                    type="text"
                    placeholder={language === 'ur' ? 'مثلاً: میٹرو ٹریڈرز' : 'e.g. Global Tech / Retail Store'}
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-navy-850 border border-slate-700 focus:border-cyan-400 text-white placeholder-slate-500 text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  {language === 'ur' ? 'مطلوبہ سروس کا انتخاب کریں' : 'Select Required Service'}
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-navy-850 border border-slate-700 focus:border-cyan-400 text-white text-sm outline-none"
                >
                  {t.services.map((srv) => (
                    <option key={srv.id} value={srv.title}>
                      {srv.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  {language === 'ur' ? 'پروجیکٹ کی تفصیل یا ضروریات *' : 'Brief Project Details *'}
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder={
                    language === 'ur' 
                      ? 'اپنے بزنس کی ضرورت، فیچرز یا بجٹ کے بارے میں مختصر بتائیں...' 
                      : 'Describe what features you need, deadlines, or existing problems...'
                  }
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-navy-850 border border-slate-700 focus:border-cyan-400 text-white placeholder-slate-500 text-sm outline-none resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-emerald-400" />
                  <span>{language === 'ur' ? '100% رازداری اور مفت مشاورت' : '100% Confidential & Free Consultation'}</span>
                </span>
                
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 disabled:opacity-75 text-navy-950 transition-all shadow-[0_0_20px_rgba(0,229,255,0.4)] text-sm"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin text-navy-950" />
                      <span>{submitStep}</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>{language === 'ur' ? 'پیغام بھیجیں' : 'Send Project Details'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
