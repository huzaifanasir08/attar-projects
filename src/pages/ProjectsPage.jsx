import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  FolderGit2, 
  Sparkles, 
  Building,
  CheckCircle2, 
  MessageCircle,
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import TechGridBackground from '../components/TechGridBackground';
import SectionHeading from '../components/SectionHeading';
import ContactModal from '../components/ContactModal';
import SkeletonCard from '../components/SkeletonCard';
import { useLanguage } from '../context/LanguageContext';
import { companyData } from '../data/companyData';

export default function ProjectsPage() {
  const { language, isRTL } = useLanguage();
  const t = companyData[language];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isFiltering, setIsFiltering] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    }
  }, [location.hash]);

  const categories = language === 'ur'
    ? ['All', 'انوینٹری و پی او ایس', 'مصنوعی ذہانت و چیٹ بوٹس', 'بزنس مینجمنٹ', 'ساس پروجیکٹس', 'موبائل و ڈیسک ٹاپ', 'پورٹ فولیو و ویب']
    : ['All', 'Inventory & POS', 'AI & Chatbots', 'Business Management', 'SaaS Projects', 'Mobile & Desktop', 'Portfolios & Web'];

  const handleCategoryChange = (cat) => {
    if (cat === selectedCategory) return;
    setIsFiltering(true);
    setSelectedCategory(cat);
    setTimeout(() => {
      setIsFiltering(false);
    }, 280);
  };

  const filteredProjects = t.projects.filter((p) => {
    if (selectedCategory === 'All') return true;
    return p.category === selectedCategory;
  });

  return (
    <TechGridBackground>
      {/* Hero Header */}
      <section className="pt-36 pb-14 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(0,229,255,0.15)] mb-6">
            <FolderGit2 size={14} className="text-cyan-400" />
            <span>{isRTL ? 'ہمارے پروجیکٹس' : 'Completed Projects'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl mx-auto mb-6 leading-tight">
            {isRTL ? (
              <>کامیاب پروجیکٹس اور <span className="gradient-text">حقیقی کاروباری نتائج</span></>
            ) : (
              <>Real Client Case Studies & <span className="gradient-text">Live Applications</span></>
            )}
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
            {isRTL 
              ? 'دیکھیں کہ کس طرح ہمارے بنائے ہوئے سسٹمز نے کسٹمرز کے وقت، عملے کی محنت اور اخراجات میں واضح بچت پیدا کی۔' 
              : 'Explore the actual problems we solved, the architectures we designed, and the measurable business growth achieved.'}
          </p>

          {/* Filter Pills with skeleton trigger */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-cyan-500 text-navy-950 font-bold shadow-[0_0_15px_rgba(0,229,255,0.4)]'
                    : 'bg-navy-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects List */}
      <section className="py-10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isFiltering ? (
            <SkeletonCard type="project" count={filteredProjects.length || 3} />
          ) : (
            <div className="space-y-14 sm:space-y-16">
              {filteredProjects.map((project) => (
                <div
                  key={project.id}
                  id={project.id}
                  className="glass-panel rounded-3xl border border-slate-800 overflow-hidden scroll-mt-28 group"
                >
                  {/* Banner Image */}
                  <div className="relative h-60 sm:h-72 md:h-80 w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/20" />
                    
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full text-xs font-mono bg-navy-950/90 border border-cyan-500/40 text-cyan-300 backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>

                    <div className="absolute bottom-5 left-5 right-5">
                      <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
                        <Building size={14} />
                        <span>{project.client}</span>
                      </div>
                      <h2 className="text-xl sm:text-3xl font-extrabold text-white">
                        {project.title}
                      </h2>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-8 lg:p-10 space-y-6">
                    
                    {/* Metrics */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {project.impact.map((m, mi) => (
                        <div 
                          key={mi}
                          className="p-4 rounded-xl bg-navy-900/90 border border-cyan-500/20 text-center"
                        >
                          <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono">
                            {m.value}
                          </div>
                          <div className="text-xs font-bold text-white mt-1">
                            {m.label}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            {m.desc}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Challenge & Solution */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                      <div className="p-5 rounded-xl bg-navy-900/50 border border-slate-800 space-y-2">
                        <span className="text-xs font-bold text-rose-400 uppercase tracking-wider block">
                          {isRTL ? '⚠️ مسئلہ یا پرانی پریشانی:' : '⚠️ The Challenge:'}
                        </span>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {project.challenge}
                        </p>
                      </div>

                      <div className="p-5 rounded-xl bg-navy-900/50 border border-slate-800 space-y-2">
                        <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">
                          {isRTL ? '✅ Attar Projects کا حل:' : '✅ The Attar Solution:'}
                        </span>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    </div>

                    {/* Tags & Action */}
                    <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {project.tags.map((tag, ti) => (
                          <span key={ti} className="px-2.5 py-1 rounded text-[11px] font-mono bg-slate-900 text-cyan-300 border border-slate-800">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 w-full sm:w-auto">
                        <button
                          onClick={() => setModalOpen(true)}
                          className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-navy-900 hover:bg-slate-800 text-white border border-cyan-500/30 hover:border-cyan-400 transition-all"
                        >
                          <Sparkles size={14} className="text-cyan-400" />
                          <span>{isRTL ? 'ایسا ہی سسٹم بنوائیں' : 'Build Similar System'}</span>
                        </button>

                        <a
                          href={`https://wa.me/${t.brand.whatsapp.replace(/[^0-9]/g, '')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md"
                          title={isRTL ? 'واٹس ایپ پر پوچھیں' : 'Ask on WhatsApp'}
                        >
                          <MessageCircle size={16} />
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quote Modal */}
      <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </TechGridBackground>
  );
}
