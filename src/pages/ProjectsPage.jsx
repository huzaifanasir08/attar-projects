import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
  FolderGit2, 
  ArrowUpRight, 
  ExternalLink, 
  TrendingUp, 
  CheckCircle2, 
  Cpu, 
  Layers, 
  Filter,
  Sparkles,
  Calendar,
  Building,
  Terminal
} from 'lucide-react';
import TechGridBackground from '../components/TechGridBackground';
import SectionHeading from '../components/SectionHeading';
import AnimatedIcon from '../components/AnimatedIcon';
import ContactModal from '../components/ContactModal';
import { projectsData } from '../data/companyData';

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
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

  const categories = ['All', 'Fintech & Banking', 'Healthcare & AI', 'Logistics & IoT', 'E-Commerce', 'Cybersecurity', 'CleanTech & IoT'];

  const filteredProjects = projectsData.filter((p) => {
    if (selectedCategory === 'All') return true;
    return p.category === selectedCategory;
  });

  return (
    <TechGridBackground>
      {/* Projects Hero */}
      <section className="pt-36 pb-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(0,229,255,0.15)] mb-6">
            <FolderGit2 size={14} className="text-cyan-400" />
            <span>Architecture Portfolio</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl mx-auto mb-6">
            Engineered Impact: <span className="gradient-text">Case Studies & Deployments</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed mb-10">
            A transparent look into the technical hurdles, architectural breakthroughs, and benchmarked metrics delivered for our global enterprise partners.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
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

      {/* Projects In-Depth List */}
      <section className="py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              id={project.slug}
              className="glass-panel rounded-3xl border border-slate-800 overflow-hidden scroll-mt-28 group"
            >
              {/* Top Banner Image with Overlay */}
              <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
                <img
                  src={project.bannerImage || project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/70 to-navy-950/20" />
                
                {/* Floating Top Header on image */}
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-mono bg-navy-950/80 border border-cyan-500/40 text-cyan-300 backdrop-blur-md">
                    {project.category}
                  </span>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-slate-900/80 text-slate-300 border border-slate-700 backdrop-blur-md">
                    <Calendar size={13} className="text-cyan-400" />
                    <span>Completed: {project.completionDate}</span>
                  </div>
                </div>

                {/* Bottom title on image */}
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-1">
                    <Building size={14} />
                    <span>Client: {project.client}</span>
                    <span className="text-slate-500">•</span>
                    <span>Duration: {project.duration}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
                    {project.title}
                  </h2>
                </div>
              </div>

              {/* In-depth details body */}
              <div className="p-6 sm:p-10 lg:p-12 space-y-8">
                
                {/* Metrics Highlight Banner */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {project.metrics.map((m, mi) => (
                    <div 
                      key={mi}
                      className="p-5 rounded-2xl bg-navy-900/90 border border-cyan-500/20 text-center flex flex-col justify-center"
                    >
                      <div className="text-3xl font-extrabold text-white font-mono text-cyan-400">
                        {m.value}
                      </div>
                      <div className="text-xs font-bold text-slate-300 mt-1 uppercase tracking-wider">
                        {m.label}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        {m.change}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Challenge & Solution Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
                  <div className="space-y-3 p-6 rounded-2xl bg-navy-900/50 border border-slate-800">
                    <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase font-bold">
                      <Terminal size={15} />
                      <span>The Architectural Challenge</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>

                  <div className="space-y-3 p-6 rounded-2xl bg-navy-900/50 border border-slate-800">
                    <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase font-bold">
                      <Cpu size={15} />
                      <span>The Attar Engineering Solution</span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </div>

                {/* Architectural Highlights */}
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    Key Technical Breakthroughs & Implementation Highlights
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {project.highlights.map((high, hi) => (
                      <div key={hi} className="p-4 rounded-xl bg-navy-950 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
                        <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                        <span>{high}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack & Action Strip */}
                <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-slate-400 font-mono">Stack:</span>
                    {project.technologies.map((t, ti) => (
                      <span key={ti} className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 text-cyan-300 border border-slate-800">
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setModalOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold bg-navy-900 hover:bg-slate-800 text-white border border-cyan-500/30 hover:border-cyan-400 transition-all shrink-0"
                  >
                    <Sparkles size={14} className="text-cyan-400" />
                    <span>Request Similar Architecture Blueprint</span>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quote / Architecture Consultation Modal */}
      <ContactModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </TechGridBackground>
  );
}
