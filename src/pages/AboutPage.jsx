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
  Users,
  Building,
  Layers,
  Zap
} from 'lucide-react';
import TechGridBackground from '../components/TechGridBackground';
import SectionHeading from '../components/SectionHeading';
import AnimatedIcon from '../components/AnimatedIcon';
import { companyInfo, teamMembers } from '../data/companyData';

export default function AboutPage() {
  const milestones = [
    {
      year: "2018",
      title: "Founding & High-Scale Microservices",
      desc: "Founded by Zaid Attar to solve complex distributed throughput bottlenecks for emerging fintech and healthcare startups."
    },
    {
      year: "2020",
      title: "Cloud Infrastructure Expansion",
      desc: "Attained AWS Advanced Tier & Google Cloud Partner status. Managed multi-region migrations for over 50 global companies."
    },
    {
      year: "2022",
      title: "Cybersecurity & DevSecOps Practice",
      desc: "Integrated zero-trust security and continuous automated compliance frameworks into our delivery pipelines."
    },
    {
      year: "2024",
      title: "AI & Neural Systems Group",
      desc: "Established our specialized AI lab, deploying domain-adapted LLMs, autonomous agentic workflows, and real-time computer vision."
    },
    {
      year: "2026",
      title: "Global Enterprise Presence",
      desc: "Supporting 240+ enterprise deployments with 99.99% uptime SLAs across North America, EMEA, and APAC."
    }
  ];

  const certifications = [
    { name: "AWS Certified Solutions Partner", issuer: "Amazon Web Services" },
    { name: "Google Cloud Premier Partner", issuer: "Google" },
    { name: "ISO / IEC 27001 Certified", issuer: "Information Security Management" },
    { name: "SOC 2 Type II Audited", issuer: "AICPA Compliance" },
    { name: "Kubernetes Certified Service Provider", issuer: "CNCF" },
    { name: "HIPAA Security Assured", issuer: "HHS Healthcare Standard" }
  ];

  return (
    <TechGridBackground>
      {/* Hero Header */}
      <section className="pt-36 pb-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(0,229,255,0.15)] mb-6">
            <Cpu size={14} className="text-cyan-400" />
            <span>About Attar Projects</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl mx-auto mb-6">
            Engineering the <span className="gradient-text">Architectural Foundations</span> of Tomorrow
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed">
            We are a high-caliber technology solutions consultancy composed of senior software architects, cloud engineers, and machine learning researchers dedicated to eliminating digital friction.
          </p>
        </div>
      </section>

      {/* Mission & Vision Split */}
      <section className="py-16 relative border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-slate-800 relative group overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-cyan-950/80 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6">
                <Target size={24} />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">Our Mission</h2>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                To equip progressive enterprises with bulletproof software engineering and intelligent computational systems that scale effortlessly, safeguard mission-critical data, and unlock unassailable operational advantages.
              </p>
            </div>

            <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-slate-800 relative group overflow-hidden">
              <div className="w-12 h-12 rounded-xl bg-purple-950/80 border border-purple-500/30 flex items-center justify-center text-purple-400 mb-6">
                <Compass size={24} />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">Our Vision</h2>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                To be the world’s most trusted technical engineering ally for complex software systems — renowned for mathematical rigor, architectural integrity, and the harmonious unification of cloud infrastructure with cognitive AI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Philosophy & Core Values */}
      <section className="py-20 relative border-t border-slate-800/80 bg-navy-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our DNA"
            title="Core Engineering Values"
            subtitle="The uncompromising standards guiding every commit, architectural design document, and infrastructure deployment."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-panel p-8 rounded-2xl border border-slate-800">
              <div className="w-12 h-12 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-center text-cyan-400 mb-6">
                <Terminal size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Deterministic Code Quality</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                We believe that reliable software is engineered through precision, not luck. All systems pass static analysis, strict type-checking, fuzz testing, and automated end-to-end regression validation.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-2xl border border-slate-800">
              <div className="w-12 h-12 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-center text-emerald-400 mb-6">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Security-by-Default</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Zero-trust is not an addon. Security principles, cryptographic boundaries, and audit logging are baked into every API contract, database schema, and deployment cluster from day one.
              </p>
            </div>

            <div className="glass-panel p-8 rounded-2xl border border-slate-800">
              <div className="w-12 h-12 rounded-xl bg-navy-900 border border-slate-800 flex items-center justify-center text-purple-400 mb-6">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">No Vendor Lock-In</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                We prioritize open-source standards, portable containerized orchestration, and Infrastructure-as-Code so you retain complete sovereignty and ownership of your intellectual property.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline / Milestones */}
      <section className="py-20 relative border-t border-slate-800/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="The Journey"
            title="Our Evolution & Milestones"
            subtitle="From a boutique distributed systems lab to a full-stack tech solution powerhouse."
          />

          <div className="relative border-l border-cyan-500/30 ml-4 md:ml-32 space-y-12">
            {milestones.map((item, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12 group">
                {/* Node icon indicator */}
                <div className="absolute -left-3 top-1.5 w-6 h-6 rounded-full bg-navy-950 border-2 border-cyan-400 flex items-center justify-center shadow-[0_0_12px_rgba(0,229,255,0.6)]">
                  <div className="w-2 h-2 rounded-full bg-cyan-400" />
                </div>

                <div className="md:absolute md:-left-32 md:top-1 text-sm font-mono text-cyan-400 font-bold mb-1 md:mb-0">
                  {item.year}
                </div>

                <div className="glass-panel p-6 rounded-2xl border border-slate-800 group-hover:border-cyan-500/40 transition-colors">
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Principal Engineers */}
      <section className="py-20 relative border-t border-slate-800/80 bg-navy-950/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Technical Leadership"
            title="Meet the Architects Behind Attar Projects"
            subtitle="Decades of collective experience leading engineering organizations at global scale."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, idx) => (
              <div 
                key={idx}
                className="glass-panel glass-panel-hover rounded-2xl border border-slate-800 overflow-hidden flex flex-col"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-transparent" />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                    <p className="text-xs font-mono text-cyan-400 mb-3">{member.role}</p>
                    <p className="text-xs text-slate-400 leading-relaxed mb-4">
                      {member.bio}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-800/80 text-[11px] font-mono text-slate-400">
                    <span className="text-cyan-400 font-semibold">Focus: </span>
                    {member.specialty}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Certifications */}
      <section className="py-16 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase font-mono tracking-widest text-slate-400 mb-8">
            Verified Certifications & Compliance Credentials
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {certifications.map((cert, idx) => (
              <div 
                key={idx}
                className="glass-panel p-4 rounded-xl border border-slate-800 flex flex-col items-center justify-center text-center hover:border-cyan-500/40 transition-colors"
              >
                <Award size={24} className="text-cyan-400 mb-2" />
                <h4 className="text-xs font-bold text-white">{cert.name}</h4>
                <p className="text-[10px] text-slate-400 mt-1">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 border-t border-slate-800/80 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-4">Want to Collaborate with Our Engineering Team?</h2>
          <p className="text-slate-300 text-sm mb-6">
            We are always eager to tackle complex algorithmic, cloud, or system-level challenges.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-bold bg-cyan-400 hover:bg-cyan-300 text-navy-950 transition-all shadow-[0_0_20px_rgba(0,229,255,0.4)]"
          >
            <span>Connect with Our Leadership</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </TechGridBackground>
  );
}
