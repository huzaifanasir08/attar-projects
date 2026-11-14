import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Sparkles, 
  MessageSquare, 
  Building,
  HelpCircle,
  ChevronDown,
  Terminal,
  Cpu
} from 'lucide-react';
import TechGridBackground from '../components/TechGridBackground';
import SectionHeading from '../components/SectionHeading';
import AnimatedIcon from '../components/AnimatedIcon';
import { companyInfo } from '../data/companyData';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    role: '',
    phone: '',
    service: 'Enterprise Software Engineering',
    timeline: 'Within 30 Days',
    budget: '$50,000 - $100,000',
    ndaRequired: true,
    message: ''
  });

  const faqs = [
    {
      q: "What is Attar Projects' typical engagement model?",
      a: "We offer three primary engagement models: (1) Turnkey Solution Delivery with fixed milestones; (2) Embedded SWAT Engineering Pods who integrate directly into your Jira/Git sprint cycles; and (3) Strategic Architectural Advisory & Code Audits."
    },
    {
      q: "Who owns the Intellectual Property (IP) and source code?",
      a: "You retain 100% full, exclusive intellectual property ownership of all custom software, documentation, architecture diagrams, and pipeline scripts produced during our engagement upon milestone payment."
    },
    {
      q: "How fast can an engineering squad be spun up?",
      a: "Our core architectural leads can initiate discovery within 48 to 72 hours. Full dedicated pods of senior engineers, DevOps, and QA specialists typically mobilize in 7 to 14 calendar days."
    },
    {
      q: "Do you sign Mutual Non-Disclosure Agreements (NDAs)?",
      a: "Yes, absolutely. We sign bilateral standard NDAs prior to any proprietary code inspections, data ingestion, or architectural roadmap reviews."
    },
    {
      q: "What are your post-launch support and SLA policies?",
      a: "We provide 24/7/365 Site Reliability Engineering (SRE) support with guaranteed sub-15 minute P0 response times, automated health telemetry, and regular vulnerability patching."
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <TechGridBackground>
      {/* Contact Hero */}
      <section className="pt-36 pb-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-950/70 border border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(0,229,255,0.15)] mb-6">
            <MessageSquare size={14} className="text-cyan-400" />
            <span>Connect with Engineering</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight max-w-4xl mx-auto mb-6">
            Initiate Your <span className="gradient-text">Architectural Consultation</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed">
            Have a project in mind, an architectural bottleneck, or an AI workflow to build? Connect directly with our Principal Solutions Architects.
          </p>
        </div>
      </section>

      {/* Main Grid: Form + Direct Channels */}
      <section className="py-12 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Direct Info & SRE Status */}
            <div className="lg:col-span-5 space-y-8">
              <div className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-6">
                <h2 className="text-2xl font-bold text-white">Direct Communication</h2>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Our senior engineering leads respond directly without sales intermediaries. Expect rigorous technical clarity from the very first conversation.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-3.5 text-sm">
                    <div className="p-2.5 rounded-xl bg-navy-900 border border-slate-800 text-cyan-400">
                      <Mail size={18} />
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block">General & Technical Inquiries</span>
                      <a href={`mailto:${companyInfo.email}`} className="font-semibold text-white hover:text-cyan-400 transition-colors">
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 text-sm">
                    <div className="p-2.5 rounded-xl bg-navy-900 border border-slate-800 text-cyan-400">
                      <Terminal size={18} />
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block">Solutions Architecture Desk</span>
                      <a href={`mailto:${companyInfo.salesEmail}`} className="font-semibold text-white hover:text-cyan-400 transition-colors">
                        {companyInfo.salesEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 text-sm">
                    <div className="p-2.5 rounded-xl bg-navy-900 border border-slate-800 text-cyan-400">
                      <Phone size={18} />
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block">Direct Line</span>
                      <a href={`tel:${companyInfo.phone}`} className="font-semibold text-white hover:text-cyan-400 transition-colors">
                        {companyInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 text-sm">
                    <div className="p-2.5 rounded-xl bg-navy-900 border border-slate-800 text-cyan-400">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block">Headquarters</span>
                      <span className="text-white font-medium">
                        {companyInfo.headquarters}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 text-sm">
                    <div className="p-2.5 rounded-xl bg-navy-900 border border-slate-800 text-cyan-400">
                      <Clock size={18} />
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block">Operating Hours</span>
                      <span className="text-white font-medium">
                        {companyInfo.operatingHours}
                      </span>
                    </div>
                  </div>
                </div>

                {/* SRE Operational Telemetry Card */}
                <div className="p-4 rounded-2xl bg-navy-950/90 border border-cyan-500/30 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <div>
                      <span className="text-white font-semibold block">SRE Standby: Operational</span>
                      <span className="text-slate-400 text-[11px]">Sub-15m P0 Incident SLA</span>
                    </div>
                  </div>
                  <span className="font-mono text-cyan-400 text-[11px]">99.99% Uptime</span>
                </div>
              </div>

              {/* Security & Confidentiality assurance */}
              <div className="glass-panel p-6 rounded-2xl border border-slate-800 flex items-start gap-3 text-xs text-slate-300">
                <ShieldCheck size={20} className="text-emerald-400 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-white font-semibold">Strict Confidentiality Guarantee:</strong> All communication, shared code samples, and architecture blueprints are protected by mutual non-disclosure agreements under strict legal compliance.
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Proposal Form */}
            <div className="lg:col-span-7">
              <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-cyan-500/20 shadow-2xl relative">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500" />

                {submitted ? (
                  <div className="py-16 text-center flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mb-6 animate-bounce">
                      <CheckCircle2 size={44} />
                    </div>
                    <h3 className="text-3xl font-extrabold text-white mb-3">Project Dossier Received</h3>
                    <p className="text-slate-300 max-w-lg mb-8 text-base leading-relaxed">
                      Thank you, <span className="text-cyan-400 font-semibold">{formData.name}</span>. Your brief has been dispatched directly to our Technical Steering Committee. A Principal Architect will follow up at <span className="text-cyan-400 font-semibold">{formData.email}</span> within 4 hours.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-8 py-3 rounded-xl font-bold bg-cyan-400 text-navy-950 hover:bg-cyan-300 transition-all shadow-[0_0_20px_rgba(0,229,255,0.4)]"
                    >
                      Submit Another Project Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">Request Technical Proposal</h3>
                      <p className="text-xs sm:text-sm text-slate-400">
                        Fill out the specifications below to receive an architectural estimate and implementation roadmap.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-mono">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Elena Rostova"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-navy-900 border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white placeholder-slate-500 text-sm outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-mono">
                          Corporate Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="elena@enterprise.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-navy-900 border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white placeholder-slate-500 text-sm outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-mono">
                          Company / Venture
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Apex Financial"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-navy-900 border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white placeholder-slate-500 text-sm outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-mono">
                          Direct Phone Number
                        </label>
                        <input
                          type="tel"
                          placeholder="+1 (555) 234-5678"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-navy-900 border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white placeholder-slate-500 text-sm outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-mono">
                          Primary Engineering Need
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-navy-900 border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white text-sm outline-none transition-all"
                        >
                          <option value="Enterprise Software Engineering">Enterprise Software Engineering</option>
                          <option value="Cloud Architecture & Migration">Cloud Architecture & Migration</option>
                          <option value="AI & Machine Learning Systems">AI & Machine Learning Systems</option>
                          <option value="DevOps & Site Reliability">DevOps & Site Reliability</option>
                          <option value="Cybersecurity & Governance">Cybersecurity & Governance</option>
                          <option value="Digital Product & UI/UX">Digital Product & UI/UX</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-mono">
                          Estimated Budget
                        </label>
                        <select
                          value={formData.budget}
                          onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-navy-900 border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white text-sm outline-none transition-all"
                        >
                          <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                          <option value="$50,000 - $100,000">$50,000 - $100,000</option>
                          <option value="$100,000 - $250,000">$100,000 - $250,000</option>
                          <option value="$250,000+">$250,000+ (Enterprise)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5 uppercase font-mono">
                        Project Scope & Architecture Challenges *
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Detail the technical hurdles, architecture requirements, throughput goals, or current stack limitations..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-navy-900 border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white placeholder-slate-500 text-sm outline-none transition-all resize-none"
                      />
                    </div>

                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        id="nda"
                        checked={formData.ndaRequired}
                        onChange={(e) => setFormData({ ...formData, ndaRequired: e.target.checked })}
                        className="w-4 h-4 rounded text-cyan-500 bg-navy-900 border-slate-700 focus:ring-cyan-400"
                      />
                      <label htmlFor="nda" className="text-xs text-slate-300 cursor-pointer">
                        Execute Mutual Non-Disclosure Agreement (NDA) before detailed discovery
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-navy-950 transition-all shadow-[0_0_25px_rgba(0,229,255,0.4)] flex items-center justify-center gap-2 text-base"
                    >
                      <Send size={18} />
                      <span>Transmit Project Brief to Architects</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 relative border-t border-slate-800/80 bg-navy-950/40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Knowledge Base"
            title="Frequently Asked Technical Questions"
            subtitle="Straightforward answers regarding our engineering practices, IP ownership, and mobilization speeds."
          />

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="glass-panel rounded-2xl border border-slate-800 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between text-white font-semibold text-base sm:text-lg hover:text-cyan-300 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown 
                    size={20} 
                    className={`text-cyan-400 transition-transform duration-300 ${
                      openFaq === idx ? 'transform rotate-180' : ''
                    }`} 
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 text-sm text-slate-300 leading-relaxed border-t border-slate-800/80 pt-4 animate-fadeIn">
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
