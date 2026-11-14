import React from 'react';
import { ShieldCheck, MessageCircle, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { companyData } from '../data/companyData';

export default function HumanGuarantee() {
  const { language, isRTL } = useLanguage();
  const t = companyData[language];

  return (
    <section className="py-14 sm:py-20 relative border-t border-slate-800/80 bg-navy-950/70">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-cyan-500/25 relative overflow-hidden shadow-2xl">
          {/* Subtle gradient light orb */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Founder Avatar & Badge */}
            <div className="md:col-span-4 text-center flex flex-col items-center">
              <div className="relative mb-3">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-cyan-400 p-1 bg-navy-900 shadow-[0_0_25px_rgba(0,229,255,0.3)]">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80"
                    alt="Zaid Attar"
                    className="w-full h-full object-cover rounded-xl"
                  />
                </div>
                <div className="absolute -bottom-2 -right-2 p-1.5 rounded-full bg-emerald-500 text-white shadow-md">
                  <ShieldCheck size={16} />
                </div>
              </div>

              <h4 className="text-base sm:text-lg font-bold text-white">
                {isRTL ? 'زید عطار' : 'Zaid Attar'}
              </h4>
              <p className="text-xs text-cyan-400 font-mono">
                {isRTL ? 'بانی اور لیڈ انجینئر' : 'Founder & Lead Architect'}
              </p>
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-900/90 border border-slate-800 text-[11px] text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{isRTL ? 'براہ راست رابطہ دستیاب' : 'Direct Line Available'}</span>
              </div>
            </div>

            {/* Sincere Human Promise Content */}
            <div className="md:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-xs font-semibold text-cyan-300">
                <HeartHandshake size={14} className="text-cyan-400" />
                <span>{isRTL ? 'ہمارا ذاتی اخلاقی وعدہ' : 'Our Personal Promise to Every Client'}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                {isRTL ? (
                  <>«ہم کوئی گمنام ایجنسی نہیں، آپ کا براہ راست رابطہ ہمارے حقیقی انجینئرز سے ہوگا»</>
                ) : (
                  <>"You speak directly with the engineers building your code — no middlemen, no corporate runarounds."</>
                )}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {isRTL ? (
                  <>ہم جانتے ہیں کہ اکثر کاروباری حضرات کو سافٹ ویئر کمپنیوں کے تاخیری رویے یا کال نہ اٹھانے کی پریشانی ہوتی ہے۔ عطار پروجیکٹس میں ہمارا بنیادی اصول یہ ہے کہ ہم ہر پروجیکٹ کے بعد 24 گھنٹے مدد کے لیے موجود رہتے ہیں۔ آپ کو واٹس ایپ پر حقیقی انسان جواب دیتا ہے، کوئی خودکار بوٹ نہیں۔</>
                ) : (
                  <>We know how frustrating it is when agencies disappear after receiving payment or hand off projects to inexperienced juniors. At Attar Projects, you get direct WhatsApp and phone access to our lead architects. If your POS, payment gateway, or server ever glitches, we jump on it immediately.</>
                )}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span>{isRTL ? 'ڈلیوری مکمل ہونے پر تسلی بخش ٹریننگ' : 'Full Staff Training & Video Guides'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-emerald-400 shrink-0" />
                  <span>{isRTL ? 'تمام کوڈ اور ڈیٹا کی 100% ملکیت' : '100% Client Code & Database Rights'}</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${t.brand.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-md text-xs sm:text-sm transition-all"
                >
                  <MessageCircle size={16} />
                  <span>{isRTL ? 'بانی سے براہ راست واٹس ایپ پر بات کریں' : 'Chat Directly with Zaid on WhatsApp'}</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
