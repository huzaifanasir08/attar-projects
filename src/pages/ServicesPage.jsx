import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Code2, 
  Cpu, 
  Terminal, 
  ShieldCheck, 
  Layout, 
  Server, 
  Database,
  Search,
  Zap,
  Workflow
} from 'lucide-react';
import TechGridBackground from '../components/TechGridBackground';
import SectionHeading from '../components/SectionHeading';
import AnimatedIcon from '../components/AnimatedIcon';
import ContactModal from '../components/ContactModal';
import { servicesData } from '../data/companyData';

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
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

  const categories = ['All', 'Infrastructure', 'Development', 'Artificial Intelligence', 'Operations', 'Security', 'Design & UX'];

  const filteredServices = servicesData.filter((service) => {
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    const matchesSearch = 
      service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const openQuoteForService = (title) => {
    setActiveServiceModal(title);
    setModalOpen(true);
  };

  const engineeringProcess = [
    {
      step: "01",
      name: "Architectural Audit & Discovery",
      desc: "Deep-dive analysis into your current codebase, latency bottlenecks, traffic spikes, and threat model vectors."
    },
    {
      step: "02",
      name: "Topology & Solution Blueprint",
      desc: "We generate comprehensive RFCs, system design diagrams, entity-relationship schemas, and IaC Terraform models."
    },
    {
      step: "03",
      name: "Agile Sprint Implementation",
      desc: "Iterative feature delivery with 100% test coverage, daily standups, and bi-weekly staging environment demos."
    },
    {
      step: "04",
      name: "Automated QA & DevSecOps",
      desc: "Fuzzing, chaos testing, static security vulnerability scanning, and load simulation up to 100,000 req/sec."
    },
    {
      step: "05",
      name: "Canary Deployment & Rollout",
      desc: "Zero-downtime blue-green or progressive rollout with real-time synthetic transaction telemetry."
    },
    {
      step: "06",
      name: "Continuous SRE & SLA Assurance",
      desc: "24/7/365 observability monitoring, self-healing node clusters, and guaranteed sub-15 minute incident SLAs."
    }
  ];

  return (
    <TechGridBackground>
      {/* Services Hero */}
      <section className="pt-36 pb-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(0,229,255,0.15)] mb-6">
            <Layers size={14} className="text-cyan-400" />
            <span>Engineering Capabilities</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl mx-auto mb-6">
            Enterprise Solutions <span className="gradient-text">Engineered for Scale</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed mb-10">
            From containerized multi-cloud infrastructure to bespoke AI algorithms and high-frequency backends, we build systems that endure.
          </p>

          {/* Search & Filter Control Bar */}
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search capabilities, frameworks (e.g. Kubernetes, AI, Python)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-navy-900/90 border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white placeholder-slate-400 text-sm outline-none backdrop-blur-md transition-all shadow-lg"
              />
            </div>

            {/* Filter pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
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
        </div>
      </section>

      {/* Detailed Services Listing */}
      <section className="py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {filteredServices.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className="glass-panel rounded-3xl p-8 sm:p-12 border border-slate-800 relative scroll-mt-28 overflow-hidden group"
            >
              {/* Top gradient border */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${service.accentColor}`} />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                
                {/* Left Overview Column */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-navy-900 border border-slate-800 flex items-center justify-center text-cyan-400 shadow-[0_0_20px_rgba(0,229,255,0.15)] group-hover:border-cyan-400/40 transition-colors">
                      <AnimatedIcon name={service.icon} size={32} variant="cyan" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-cyan-950/80 text-cyan-300 border border-cyan-500/30">
                          {service.category}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">
                          {service.badge}
                        </span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {service.overview}
                  </p>

                  {/* Capabilities Checklist */}
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-wider text-cyan-400 mb-3">
                      Core Technical Capabilities
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.capabilities.map((cap, ci) => (
                        <div key={ci} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
                          <CheckCircle2 size={16} className="text-cyan-400 shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div className="p-4 rounded-2xl bg-navy-900/80 border border-slate-800">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                      Key Client Deliverables
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.deliverables.map((deliv, di) => (
                        <li key={di} className="text-xs text-slate-400 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                      Associated Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((t, ti) => (
                        <span key={ti} className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-900 text-slate-300 border border-slate-800">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Action & Architecture Card */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full bg-navy-950/70 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-xs font-mono text-cyan-400 font-bold uppercase">Deployment Model</span>
                      <span className="text-xs text-emerald-400 flex items-center gap-1 font-mono">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Dedicated Pod
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-2">
                      Integrate with Your Team
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-6">
                      Available as complete turnkey delivery, embedded SWAT engineering pods, or architectural advisory contracts.
                    </p>

                    <div className="space-y-3 border-y border-slate-800 py-4 text-xs text-slate-300">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Average Kickoff:</span>
                        <span className="text-white font-mono font-semibold">Under 10 Days</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Security Clearance:</span>
                        <span className="text-white font-mono font-semibold">SOC2 & HIPAA Compliant</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Ownership:</span>
                        <span className="text-white font-mono font-semibold">100% Client IP Ownership</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() => openQuoteForService(service.title)}
                      className="w-full py-3.5 rounded-xl font-bold bg-cyan-400 hover:bg-cyan-300 text-navy-950 transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)] flex items-center justify-center gap-2 text-sm"
                    >
                      <Sparkles size={16} />
                      <span>Request Scope & Estimate</span>
                    </button>
                    <p className="text-[11px] text-center text-slate-500">
                      Response delivered within 4 business hours with direct architect access.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          ))}

          {filteredServices.length === 0 && (
            <div className="text-center py-20 glass-panel rounded-3xl border border-slate-800">
              <p className="text-slate-400 text-lg mb-4">No services match your search criteria "{searchQuery}".</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                className="px-6 py-2.5 rounded-xl bg-cyan-500 text-navy-950 font-bold text-sm"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Engineering Lifecycle Process */}
      <section className="py-24 relative border-t border-slate-800/80 bg-navy-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Methodology"
            title="The Attar Projects Delivery Protocol"
            subtitle="How we de-risk large enterprise initiatives from initial blueprint to zero-downtime production deployment."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {engineeringProcess.map((proc, idx) => (
              <div 
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all group"
              >
                <div className="text-3xl font-extrabold font-mono text-cyan-500/50 group-hover:text-cyan-400 transition-colors mb-3">
                  {proc.step}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{proc.name}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{proc.desc}</p>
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
