import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ArrowUpRight, 
  Sparkles, 
  ShieldCheck, 
  Cpu, 
  Layers, 
  Zap, 
  CheckCircle2, 
  Terminal, 
  Code2, 
  Cloud, 
  Database,
  Lock,
  Globe,
  Activity,
  Server
} from 'lucide-react';
import TechGridBackground from '../components/TechGridBackground';
import SectionHeading from '../components/SectionHeading';
import AnimatedIcon from '../components/AnimatedIcon';
import ContactModal from '../components/ContactModal';
import { companyInfo, servicesData, projectsData, testimonialsData, techStackCategories } from '../data/companyData';

export default function HomePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('');

  const openQuoteModal = (serviceTitle = '') => {
    setSelectedService(serviceTitle);
    setModalOpen(true);
  };

  return (
    <TechGridBackground>
      {/* =========================================================================
          HERO SECTION
          ========================================================================= */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        {/* Background Radial Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45rem] h-[35rem] bg-gradient-radial from-cyan-500/20 via-blue-600/10 to-transparent blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Animated status badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-navy-900/90 border border-cyan-500/30 text-xs sm:text-sm font-medium text-cyan-300 shadow-[0_0_20px_rgba(0,229,255,0.15)]">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
                </span>
                <span>Next-Gen Enterprise Engineering & AI Solutions</span>
                <span className="hidden sm:inline-block text-slate-500">|</span>
                <span className="hidden sm:inline-block font-mono text-cyan-400">v2.5 Ready</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
                Architecting <span className="gradient-text">Resilient Digital</span> Ecosystems for the Modern World
              </h1>

              {/* Subtext */}
              <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Attar Projects empowers tech-driven organizations with bespoke cloud-native systems, generative AI engines, distributed microservices, and airtight cybersecurity frameworks.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => openQuoteModal('Enterprise Solution')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full font-bold bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-navy-950 transition-all duration-200 shadow-[0_0_30px_rgba(0,229,255,0.4)] hover:shadow-[0_0_40px_rgba(0,229,255,0.6)] transform hover:-translate-y-0.5"
                >
                  <Sparkles size={18} />
                  <span>Start Technical Consultation</span>
                  <ArrowRight size={16} />
                </button>

                <Link
                  to="/services"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold bg-navy-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-cyan-500/50 transition-all duration-200 backdrop-blur-md"
                >
                  <span>Explore Capabilities</span>
                  <ArrowUpRight size={17} className="text-cyan-400" />
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-slate-400 border-t border-slate-800/80">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-cyan-400" />
                  <span>Zero-Lockin Architectures</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-emerald-400" />
                  <span>SOC2 & ISO 27001 Aligned</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap size={16} className="text-amber-400" />
                  <span>Rapid Sprint Velocity</span>
                </div>
              </div>
            </div>

            {/* Right Interactive Tech Simulation Card */}
            <div className="lg:col-span-5 relative">
              {/* Floating ambient glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-600/20 rounded-3xl blur-2xl transform rotate-1 scale-95" />

              <div className="relative glass-panel rounded-2xl p-6 border border-cyan-500/20 shadow-2xl">
                {/* Code Terminal Top Header */}
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 font-mono text-xs text-slate-400">cluster-node-01.attar.io</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-[11px] font-mono text-emerald-400">
                    <Activity size={12} className="animate-pulse" />
                    <span>HEALTHY</span>
                  </div>
                </div>

                {/* Animated Code Mockup */}
                <div className="space-y-3 font-mono text-xs text-slate-300">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <Terminal size={14} />
                    <span>deploy --env=production --cluster=attar-mesh</span>
                  </div>
                  <p className="text-slate-500">
                    // Automated Orchestration & AI Telemetry active
                  </p>
                  
                  {/* Floating metric subcard */}
                  <div className="p-3 rounded-xl bg-navy-950/90 border border-slate-800 space-y-2 mt-4">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-slate-400">Distributed Microservices</span>
                      <span className="text-cyan-400 font-bold">128 pods running</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-full w-[94%]" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-navy-950/90 border border-slate-800">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Latency P99</span>
                      <span className="text-lg font-bold text-white flex items-center gap-1">
                        14.2 ms <span className="text-emerald-400 text-xs">(-85%)</span>
                      </span>
                    </div>
                    <div className="p-3 rounded-xl bg-navy-950/90 border border-slate-800">
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Security Protocol</span>
                      <span className="text-lg font-bold text-white flex items-center gap-1">
                        mTLS 1.3 <span className="text-cyan-400 text-xs">Enforced</span>
                      </span>
                    </div>
                  </div>

                  {/* Floating Decorative Icon Badges */}
                  <div className="pt-3 flex items-center justify-between border-t border-slate-800/80 text-[11px] text-slate-400">
                    <div className="flex items-center gap-2">
                      <AnimatedIcon name="Cpu" size={16} variant="cyan" />
                      <span>Inference: 4.2x Faster</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <AnimatedIcon name="ShieldCheck" size={16} variant="emerald" />
                      <span>Zero CVEs</span>
                    </div>
                  </div>
                </div>

                {/* Floating Outer Pill Tag */}
                <div className="absolute -bottom-4 -left-4 px-4 py-2 rounded-xl bg-navy-900 border border-cyan-400/40 shadow-xl flex items-center gap-2 text-xs font-semibold text-white animate-float">
                  <AnimatedIcon name="Zap" size={16} variant="amber" />
                  <span>Sub-20ms Global Response</span>
                </div>
              </div>
            </div>

          </div>

          {/* KPI Stats Strip */}
          <div className="mt-16 md:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {companyInfo.stats.map((stat, idx) => (
              <div 
                key={idx}
                className="glass-panel p-6 rounded-2xl border border-slate-800/80 text-center hover:border-cyan-500/40 transition-all duration-300 group"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-white group-hover:text-cyan-400 transition-colors font-mono">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-400 mt-1 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          ABOUT SUMMARY SECTION (Preview for Home)
          ========================================================================= */}
      <section className="py-20 md:py-28 relative border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Who We Are"
            title="Pioneering Modern Software Architectures"
            subtitle="At Attar Projects, we don't just write code — we engineer the digital backbones that run modern enterprises."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {companyInfo.features.map((item, idx) => {
              const icons = ["Code2", "ShieldCheck", "Cpu", "Layers"];
              const colors = ["cyan", "emerald", "purple", "blue"];
              return (
                <div 
                  key={idx}
                  className="glass-panel p-6 rounded-2xl border border-slate-800/80 hover:border-cyan-500/30 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-center mb-5 group-hover:border-cyan-500/40 group-hover:bg-cyan-950/40 transition-colors">
                      <AnimatedIcon name={icons[idx]} size={22} variant={colors[idx]} />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/60 flex items-center gap-2 text-xs text-cyan-400 font-semibold group-hover:translate-x-1 transition-transform">
                    <span>Learn principles</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 underline underline-offset-8"
            >
              <span>Explore our leadership team, company history & engineering philosophy</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SERVICES SUMMARY SECTION (Preview on Home)
          ========================================================================= */}
      <section className="py-20 md:py-28 relative border-t border-slate-800/80 bg-navy-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Engineering Solutions"
            title="Specialized Technical Competencies"
            subtitle="Full-cycle engineering disciplines tailored for companies with zero tolerance for downtime or technical debt."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.slice(0, 6).map((service) => (
              <div
                key={service.id}
                className="glass-panel glass-panel-hover p-8 rounded-2xl border border-slate-800/80 relative flex flex-col justify-between group overflow-hidden"
              >
                {/* Accent top gradient stripe */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.accentColor}`} />

                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-navy-900 border border-slate-800 flex items-center justify-center group-hover:border-cyan-400/50 group-hover:bg-cyan-950/40 transition-all">
                      <AnimatedIcon name={service.icon} size={28} variant="cyan" />
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono uppercase bg-slate-900 text-slate-300 border border-slate-800">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  {/* Capabilities list */}
                  <ul className="space-y-2 mb-6">
                    {service.capabilities.slice(0, 3).map((cap, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 size={14} className="text-cyan-400 shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-slate-800/80 flex items-center justify-between">
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 group-hover:translate-x-0.5 transition-all"
                  >
                    <span>Detailed Breakdown</span>
                    <ArrowRight size={14} />
                  </Link>

                  <button
                    onClick={() => openQuoteModal(service.title)}
                    className="text-xs text-slate-400 hover:text-white transition-colors"
                  >
                    Request Proposal →
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold bg-navy-900 hover:bg-slate-800 text-white border border-cyan-500/30 hover:border-cyan-400 transition-all shadow-[0_0_20px_rgba(0,229,255,0.15)]"
            >
              <span>View All Services & Architecture Deliverables</span>
              <ArrowRight size={16} className="text-cyan-400" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          FEATURED PROJECTS / CASE STUDIES SECTION
          ========================================================================= */}
      <section className="py-20 md:py-28 relative border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Proven Impact"
            title="Featured Technical Deployments"
            subtitle="Explore how our engineering teams resolved high-stakes infrastructure and software challenges."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projectsData.slice(0, 3).map((project) => (
              <div 
                key={project.id}
                className="glass-panel glass-panel-hover rounded-2xl border border-slate-800/80 overflow-hidden flex flex-col group"
              >
                {/* Project Image */}
                <div className="relative h-52 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-navy-950/80 border border-cyan-500/40 text-cyan-300 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-400 mb-4 line-clamp-2">
                      {project.challenge}
                    </p>

                    {/* Metric highlights */}
                    <div className="grid grid-cols-2 gap-2 p-3 rounded-xl bg-navy-900/80 border border-slate-800 mb-4">
                      {project.metrics.slice(0, 2).map((m, mi) => (
                        <div key={mi}>
                          <span className="text-xs font-bold text-cyan-400 block font-mono">{m.value}</span>
                          <span className="text-[10px] text-slate-400">{m.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tags.slice(0, 3).map((tag, ti) => (
                        <span key={ti} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    to={`/projects#${project.slug}`}
                    className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-semibold text-cyan-400 hover:text-cyan-300"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 underline underline-offset-8"
            >
              <span>Browse All Enterprise Case Studies & Architecture Specs</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          TECHNOLOGY MATRIX MARQUEE
          ========================================================================= */}
      <section className="py-16 border-t border-slate-800/80 bg-navy-950/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase font-mono tracking-widest text-slate-400 mb-8">
            Technologies & Frameworks We Master
          </p>
          <div className="flex flex-wrap justify-center items-center gap-3 sm:gap-4 max-w-4xl mx-auto">
            {[
              "React", "TypeScript", "Next.js", "Node.js", "Golang", "Python", 
              "PyTorch", "Kubernetes", "AWS", "Google Cloud", "PostgreSQL", 
              "Kafka", "Docker", "Terraform", "Redis", "GraphQL", "Rust"
            ].map((tech, idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-mono text-slate-300 bg-navy-900/80 border border-slate-800 hover:border-cyan-500/40 hover:text-cyan-300 transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          TESTIMONIALS SECTION
          ========================================================================= */}
      <section className="py-20 md:py-28 relative border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Client Endorsements"
            title="Trusted by Visionary Engineering Leaders"
            subtitle="Read what CTOs and VP of Engineering have to say about partnering with Attar Projects."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map((item, idx) => (
              <div
                key={idx}
                className="glass-panel p-8 rounded-2xl border border-slate-800/80 flex flex-col justify-between"
              >
                <p className="text-sm text-slate-300 leading-relaxed italic mb-6">
                  "{item.quote}"
                </p>

                <div className="flex items-center gap-4 pt-6 border-t border-slate-800/80">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover border border-cyan-500/40"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{item.name}</h4>
                    <p className="text-xs text-cyan-400">{item.role}</p>
                    <p className="text-[11px] text-slate-400">{item.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          FINAL CALL TO ACTION BANNER
          ========================================================================= */}
      <section className="py-20 relative border-t border-slate-800/80 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="glass-panel-glow p-10 sm:p-14 rounded-3xl border border-cyan-500/30 relative overflow-hidden">
            <div className="w-16 h-16 rounded-2xl bg-cyan-950/80 border border-cyan-400/40 flex items-center justify-center mx-auto mb-6 text-cyan-400 shadow-[0_0_30px_rgba(0,229,255,0.3)]">
              <Sparkles size={32} className="animate-spin-slow" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Ready to Upgrade Your Digital Infrastructure?
            </h2>

            <p className="text-slate-300 max-w-xl mx-auto text-base sm:text-lg mb-8 leading-relaxed">
              Schedule a comprehensive 45-minute technical review with our Principal Architects. We'll evaluate your bottleneck, diagnose scalability hurdles, and craft an actionable execution plan.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => openQuoteModal('Enterprise Stack Review')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full font-bold bg-cyan-400 hover:bg-cyan-300 text-navy-950 shadow-[0_0_25px_rgba(0,229,255,0.4)] transition-all flex items-center justify-center gap-2"
              >
                <span>Book Architecture Consultation</span>
                <ArrowRight size={16} />
              </button>

              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold bg-navy-900 border border-slate-700 text-white hover:border-cyan-400 transition-all flex items-center justify-center gap-2"
              >
                <span>View Contact Channels</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reusable Quote Modal */}
      <ContactModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        preselectedService={selectedService} 
      />
    </TechGridBackground>
  );
}
