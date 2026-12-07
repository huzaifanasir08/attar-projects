import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FolderGit2,
  ArrowRight,
  Eye,
  Layers,
  MonitorSmartphone,
} from 'lucide-react';
import TechGridBackground from '../components/TechGridBackground';
import SkeletonCard from '../components/SkeletonCard';
import BrowserFrame from '../components/BrowserFrame';
import { useLanguage } from '../context/LanguageContext';
import { categories, getProjects } from '../data/projects';

export default function ProjectsPage() {
  const { language, isRTL } = useLanguage();
  const projects = getProjects(language);
  const [selected, setSelected] = useState('all');
  const [isFiltering, setIsFiltering] = useState(false);

  const usedKeys = Object.keys(categories).filter((key) => projects.some((p) => p.categoryKey === key));
  const filters = [{ key: 'all', label: isRTL ? 'تمام' : 'All' }].concat(
    usedKeys.map((key) => ({ key, label: categories[key][language] }))
  );

  const handleFilter = (key) => {
    if (key === selected) return;
    setIsFiltering(true);
    setSelected(key);
    setTimeout(() => setIsFiltering(false), 280);
  };

  const filtered = projects.filter((p) => selected === 'all' || p.categoryKey === selected);

  return (
    <TechGridBackground>
      {/* Hero Header */}
      <section className="pt-36 pb-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(0,229,255,0.15)] mb-6">
            <FolderGit2 size={14} className="text-cyan-400" />
            <span>{isRTL ? 'ہمارے پروجیکٹس' : 'Our Work'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl mx-auto mb-6 leading-tight">
            {isRTL ? (
              <>حقیقی پروجیکٹس، <span className="gradient-text">لائیو پریویو کے ساتھ</span></>
            ) : (
              <>Real Projects You Can <span className="gradient-text">Click Through</span></>
            )}
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed mb-8">
            {isRTL
              ? 'ویب سائٹس، بزنس سسٹمز، اکاؤنٹنگ سافٹ ویئر، آٹومیشن اور براؤزر ایکسٹینشن — ہر پروجیکٹ کی اسکرینز دیکھیں اور ڈیمو ڈیٹا کے ساتھ لائیو پریویو خود چلا کر دیکھیں۔'
              : 'Websites, business systems, accounting software, automation tools and a browser extension. Explore each project’s screens, then open the live preview and use it yourself with demo data.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => handleFilter(f.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selected === f.key
                    ? 'bg-cyan-500 text-navy-950 font-bold shadow-[0_0_15px_rgba(0,229,255,0.4)]'
                    : 'bg-navy-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-20 pt-4 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isFiltering ? (
            <SkeletonCard type="project" count={Math.min(filtered.length || 3, 6)} />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {filtered.map((project) => (
                <article
                  key={project.id}
                  className="glass-panel glass-panel-hover rounded-3xl border border-slate-800 overflow-hidden flex flex-col group"
                >
                  <Link to={`/projects/${project.id}`} className="block p-4 sm:p-5 pb-0 sm:pb-0">
                    <div className="relative">
                      <div
                        className="absolute -inset-6 opacity-30 blur-3xl pointer-events-none transition-opacity group-hover:opacity-50"
                        style={{ background: `radial-gradient(circle, ${project.accent}55, transparent 70%)` }}
                      />
                      <BrowserFrame
                        src={project.image}
                        alt={project.title}
                        url={`attarprojects.com${project.previewUrl}`}
                        accent={project.accent}
                        className="relative"
                        imgClassName="group-hover:scale-[1.03] transition-transform duration-700"
                      />
                    </div>
                  </Link>

                  <div className="p-5 sm:p-7 flex-1 flex flex-col">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-navy-950/90 border border-cyan-500/40 text-cyan-300">
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                        <MonitorSmartphone size={12} />
                        {project.platform}
                      </span>
                    </div>

                    <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h2>
                    {project.tagline && (
                      <p className="text-sm font-semibold mb-3" style={{ color: project.accent }}>
                        {project.tagline}
                      </p>
                    )}
                    <p className="text-sm text-slate-300 leading-relaxed mb-5">{project.summary}</p>

                    {project.impact?.length > 0 && (
                      <div className="grid grid-cols-3 gap-2 p-3 rounded-xl bg-navy-900/80 border border-slate-800 mb-5">
                        {project.impact.slice(0, 3).map((m, i) => (
                          <div key={i} className="text-center min-w-0">
                            <div className="text-xs sm:text-base font-extrabold text-cyan-400 font-mono break-words leading-tight">{m.value}</div>
                            <div className="text-[10px] sm:text-[11px] text-slate-400 leading-tight">{m.label}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags?.slice(0, 5).map((tag, i) => (
                        <span key={i} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-4 border-t border-slate-800 flex flex-wrap items-center gap-3">
                      <Link
                        to={`/projects/${project.id}`}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-navy-950 transition-all shadow-[0_0_20px_rgba(0,229,255,0.25)]"
                      >
                        <span>{isRTL ? 'کیس اسٹڈی دیکھیں' : 'View Case Study'}</span>
                        <ArrowRight size={14} className={isRTL ? 'rotate-180' : ''} />
                      </Link>
                      <a
                        href={project.previewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-navy-900 hover:bg-slate-800 text-white border border-cyan-500/30 hover:border-cyan-400 transition-all"
                      >
                        <Eye size={14} className="text-cyan-400" />
                        <span>{isRTL ? 'لائیو پریویو' : 'Live Preview'}</span>
                      </a>
                      <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-slate-500 ms-auto">
                        <Layers size={12} />
                        {project.pages.length} {isRTL ? 'اسکرینز' : 'screens'}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </TechGridBackground>
  );
}
