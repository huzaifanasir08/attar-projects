import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Eye,
  Layers,
  MessageCircle,
  MonitorSmartphone,
  Sparkles,
  Target,
  Lightbulb,
} from 'lucide-react';
import TechGridBackground from '../components/TechGridBackground';
import BrowserFrame from '../components/BrowserFrame';
import ContactModal from '../components/ContactModal';
import { useLanguage } from '../context/LanguageContext';
import { companyData } from '../data/companyData';
import { getProject, getProjects } from '../data/projects';

function ScreenGallery({ project, isRTL }) {
  const [active, setActive] = useState(0);
  const pages = project.pages;
  const page = pages[active] || pages[0];

  useEffect(() => setActive(0), [project.id]);

  const go = (delta) => setActive((i) => (i + delta + pages.length) % pages.length);

  if (!page) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6 lg:gap-8 items-start">
      {/* Screen list */}
      <div className="order-2 lg:order-1 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0 snap-x">
        {pages.map((p, i) => (
          <button
            key={p.path || 'home'}
            onClick={() => setActive(i)}
            className={`snap-start shrink-0 w-56 lg:w-full text-start rounded-xl border px-4 py-3 transition-all ${
              i === active
                ? 'bg-cyan-500/10 border-cyan-500/50 shadow-[0_0_20px_rgba(0,229,255,0.12)]'
                : 'bg-navy-900/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`w-6 h-6 shrink-0 rounded-md text-[11px] font-bold font-mono flex items-center justify-center ${
                  i === active ? 'bg-cyan-500 text-navy-950' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className={`text-sm font-bold truncate ${i === active ? 'text-white' : 'text-slate-300'}`}>{p.name}</span>
            </div>
            {i === active && p.desc && (
              <p className="hidden lg:block text-xs text-slate-400 leading-relaxed mt-2">{p.desc}</p>
            )}
          </button>
        ))}
      </div>

      {/* Active screen */}
      <div className="order-1 lg:order-2 min-w-0">
        <div className="relative group">
          <a href={page.previewUrl} target="_blank" rel="noopener noreferrer" title={isRTL ? 'لائیو کھولیں' : 'Open live'}>
            <BrowserFrame
              key={page.image}
              src={page.image}
              alt={`${project.title} · ${page.name}`}
              url={`attarprojects.com${page.previewUrl}`}
              accent={project.accent}
              eager
            />
          </a>
          {pages.length > 1 && (
            <>
              <button
                onClick={() => go(-1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy-950/80 border border-slate-700 text-white flex items-center justify-center backdrop-blur hover:border-cyan-400 transition-all"
                aria-label="Previous screen"
                dir="ltr"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => go(1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-navy-950/80 border border-slate-700 text-white flex items-center justify-center backdrop-blur hover:border-cyan-400 transition-all"
                aria-label="Next screen"
                dir="ltr"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>

        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-base font-bold text-white">
              <span className="text-cyan-400 font-mono me-2">{String(active + 1).padStart(2, '0')}/{String(pages.length).padStart(2, '0')}</span>
              {page.name}
            </h3>
            {page.desc && <p className="lg:hidden text-xs text-slate-400 leading-relaxed mt-1">{page.desc}</p>}
          </div>
          <a
            href={page.previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-navy-900 hover:bg-slate-800 text-white border border-cyan-500/30 hover:border-cyan-400 transition-all"
          >
            <ExternalLink size={13} className="text-cyan-400" />
            <span>{isRTL ? 'یہ اسکرین لائیو کھولیں' : 'Open this screen live'}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function ProjectDetailPage() {
  const { id } = useParams();
  const { language, isRTL } = useLanguage();
  const t = companyData[language];
  const project = getProject(id, language);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (project) document.title = `${project.title} | Attar Projects`;
    return () => { document.title = 'Attar Projects | Business Software, AI, SaaS & App Solutions'; };
  }, [project?.title]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!project) {
    return (
      <TechGridBackground>
        <section className="pt-40 pb-32 text-center px-4">
          <h1 className="text-3xl font-extrabold text-white mb-4">{isRTL ? 'پروجیکٹ نہیں ملا' : 'Project not found'}</h1>
          <Link to="/projects" className="inline-flex items-center gap-2 text-cyan-400 font-semibold">
            <ArrowLeft size={16} className={isRTL ? 'rotate-180' : ''} />
            {isRTL ? 'تمام پروجیکٹس' : 'All projects'}
          </Link>
        </section>
      </TechGridBackground>
    );
  }

  const all = getProjects(language);
  const index = all.findIndex((p) => p.id === project.id);
  const prev = all[(index - 1 + all.length) % all.length];
  const next = all[(index + 1) % all.length];
  const whatsappUrl = `https://wa.me/${t.brand.whatsapp.replace(/[^0-9]/g, '')}`;

  const facts = [
    { icon: Building, label: isRTL ? 'کلائنٹ' : 'Client', value: project.client },
    { icon: MonitorSmartphone, label: isRTL ? 'پلیٹ فارم' : 'Platform', value: project.platform },
    { icon: Layers, label: isRTL ? 'کیٹیگری' : 'Category', value: project.category },
    { icon: CalendarDays, label: isRTL ? 'سال' : 'Year', value: project.year },
  ].filter((f) => f.value);

  return (
    <TechGridBackground>
      {/* ===== Hero ===== */}
      <section className="pt-32 sm:pt-36 pb-12 relative overflow-hidden">
        <div
          className="absolute top-20 end-0 w-[520px] h-[520px] rounded-full blur-[120px] opacity-20 pointer-events-none"
          style={{ background: project.accent }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <Link to="/projects" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-300 mb-8">
            <ArrowLeft size={14} className={isRTL ? 'rotate-180' : ''} />
            {isRTL ? 'تمام پروجیکٹس' : 'All projects'}
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-navy-950/90 border border-cyan-500/40 text-cyan-300">
                  {project.category}
                </span>
                <span className="px-3 py-1 rounded-full text-xs bg-navy-900 border border-slate-800 text-slate-300">
                  {project.platform}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-3">{project.title}</h1>
              {project.tagline && (
                <p className="text-lg sm:text-xl font-semibold mb-5" style={{ color: project.accent }}>{project.tagline}</p>
              )}
              <p className="text-base text-slate-300 leading-relaxed mb-8 max-w-xl">{project.summary}</p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={project.previewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-cyan-500 hover:bg-cyan-400 text-navy-950 shadow-[0_0_25px_rgba(0,229,255,0.35)] transition-all"
                >
                  <Eye size={16} />
                  {isRTL ? 'لائیو پریویو کھولیں' : 'Open Live Preview'}
                </a>
                <button
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-navy-900 hover:bg-slate-800 text-white border border-cyan-500/30 hover:border-cyan-400 transition-all"
                >
                  <Sparkles size={16} className="text-cyan-400" />
                  {isRTL ? 'ایسا ہی سسٹم بنوائیں' : 'Build Something Similar'}
                </button>
              </div>
              <p className="text-[11px] text-slate-500 mt-4">
                {isRTL
                  ? 'لائیو پریویو میں صرف فرنٹ اینڈ اسکرینز اور فرضی (ڈیمو) ڈیٹا دکھایا گیا ہے۔'
                  : 'The live preview shows the frontend screens with demo data only.'}
              </p>
            </div>

            <a href={project.previewUrl} target="_blank" rel="noopener noreferrer" className="block relative group">
              <div
                className="absolute -inset-4 rounded-3xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity"
                style={{ background: `linear-gradient(135deg, ${project.accent}66, transparent 70%)` }}
              />
              <BrowserFrame
                src={project.image}
                alt={project.title}
                url={`attarprojects.com${project.previewUrl}`}
                accent={project.accent}
                className="relative"
                eager
              />
            </a>
          </div>

          {/* Impact strip */}
          {project.impact?.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-12">
              {project.impact.map((m, i) => (
                <div key={i} className="p-5 rounded-2xl bg-navy-900/80 border border-cyan-500/20 text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400 font-mono">{m.value}</div>
                  <div className="text-sm font-bold text-white mt-1">{m.label}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{m.desc}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== Overview ===== */}
      <section className="py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-6">
          <div className="space-y-6">
            <div className="glass-panel rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-extrabold text-white mb-3">{isRTL ? 'پروجیکٹ کا خلاصہ' : 'Overview'}</h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{project.overview}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-panel rounded-2xl p-6 border-t-2 !border-t-rose-500/60">
                <div className="flex items-center gap-2 mb-3">
                  <Target size={18} className="text-rose-400" />
                  <h3 className="text-sm font-bold text-rose-300 uppercase tracking-wider">{isRTL ? 'مسئلہ' : 'The Challenge'}</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{project.challenge}</p>
              </div>
              <div className="glass-panel rounded-2xl p-6 border-t-2 !border-t-cyan-500/60">
                <div className="flex items-center gap-2 mb-3">
                  <Lightbulb size={18} className="text-cyan-400" />
                  <h3 className="text-sm font-bold text-cyan-300 uppercase tracking-wider">{isRTL ? 'ہمارا حل' : 'The Solution'}</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{project.solution}</p>
              </div>
            </div>
          </div>

          <aside className="glass-panel rounded-2xl p-6 sm:p-7 h-fit space-y-5">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <div className="w-9 h-9 shrink-0 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                  <Icon size={16} className="text-cyan-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">{label}</div>
                  <div className="text-sm text-white font-semibold">{value}</div>
                </div>
              </div>
            ))}
            {project.stack?.length > 0 && (
              <div className="pt-5 border-t border-slate-800">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-3">
                  <Cpu size={13} />
                  {isRTL ? 'ٹیکنالوجی' : 'Tech Stack'}
                </div>
                <div className="flex flex-wrap gap-1.5" dir="ltr">
                  {project.stack.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded text-[11px] font-mono bg-slate-900 text-cyan-300 border border-slate-800">{s}</span>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* ===== Screens ===== */}
      <section className="py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-2">
                {project.pages.length} {isRTL ? 'اسکرینز' : 'screens'}
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                {isRTL ? 'اسکرینز کا جائزہ لیں' : 'Explore the screens'}
              </h2>
            </div>
            <p className="text-sm text-slate-400 max-w-md">
              {isRTL
                ? 'کسی بھی اسکرین پر کلک کریں تاکہ وہ ڈیمو ڈیٹا کے ساتھ لائیو کھل جائے۔'
                : 'Click any screen to open it live. Every page is interactive and uses demo data.'}
            </p>
          </div>
          <ScreenGallery project={project} isRTL={isRTL} />
        </div>
      </section>

      {/* ===== Features ===== */}
      {project.features?.length > 0 && (
        <section className="py-12 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-8">
              {isRTL ? 'اہم خصوصیات' : 'Key features'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {project.features.map((f, i) => (
                <div key={i} className="glass-panel glass-panel-hover rounded-2xl p-5 sm:p-6">
                  <CheckCircle2 size={20} className="text-cyan-400 mb-3" />
                  <h3 className="text-sm sm:text-base font-bold text-white mb-1.5">{f.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== CTA ===== */}
      <section className="py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel-glow rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-circuit-pattern opacity-40 pointer-events-none" />
            <div className="relative">
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-4">
                {isRTL ? 'آپ کو بھی ایسا سسٹم چاہیے؟' : 'Want something like this for your business?'}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto mb-8">
                {isRTL
                  ? 'ہمیں اپنی ضرورت بتائیں — ہم آپ کے کاروبار کے مطابق سسٹم ڈیزائن، تیار اور مستقل سپورٹ کرتے ہیں۔'
                  : 'Tell us what you need. We design, build and support systems shaped around how your business actually works.'}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => setModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-cyan-500 hover:bg-cyan-400 text-navy-950 transition-all"
                >
                  <Sparkles size={16} />
                  {isRTL ? 'مفت مشورہ حاصل کریں' : 'Get a Free Consultation'}
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all"
                >
                  <MessageCircle size={16} />
                  {isRTL ? 'واٹس ایپ پر بات کریں' : 'Chat on WhatsApp'}
                </a>
              </div>
            </div>
          </div>

          {/* Prev / next */}
          {all.length > 1 && (
            <div className="grid grid-cols-2 gap-4 mt-8">
              <Link to={`/projects/${prev.id}`} className="glass-panel glass-panel-hover rounded-2xl p-4 sm:p-5 flex items-center gap-3 min-w-0">
                <ArrowLeft size={18} className={`text-cyan-400 shrink-0 ${isRTL ? 'rotate-180' : ''}`} />
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-500 uppercase tracking-wider">{isRTL ? 'پچھلا' : 'Previous'}</div>
                  <div className="text-sm font-bold text-white truncate">{prev.title}</div>
                </div>
              </Link>
              <Link to={`/projects/${next.id}`} className="glass-panel glass-panel-hover rounded-2xl p-4 sm:p-5 flex items-center justify-end gap-3 text-end min-w-0">
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-500 uppercase tracking-wider">{isRTL ? 'اگلا' : 'Next'}</div>
                  <div className="text-sm font-bold text-white truncate">{next.title}</div>
                </div>
                <ArrowRight size={18} className={`text-cyan-400 shrink-0 ${isRTL ? 'rotate-180' : ''}`} />
              </Link>
            </div>
          )}
        </div>
      </section>

      <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </TechGridBackground>
  );
}
