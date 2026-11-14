import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Cpu, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUpRight, 
  Github, 
  Linkedin, 
  Twitter, 
  CheckCircle2, 
  Send,
  ShieldCheck,
  Server,
  Zap
} from 'lucide-react';
import { servicesData, companyInfo } from '../data/companyData';

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="relative bg-navy-950 border-t border-slate-800/80 pt-16 pb-12 overflow-hidden text-slate-400">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-cyan-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-400/40 text-cyan-400 shadow-[0_0_20px_rgba(0,229,255,0.2)]">
                <Cpu className="w-5 h-5 animate-pulse-slow" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                ATTAR <span className="text-cyan-400 font-light">PROJECTS</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Engineering cutting-edge digital infrastructure, resilient cloud topologies, and intelligent AI architectures for enterprise enterprises and visionary scale-ups.
            </p>

            {/* Direct Contact details */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2.5 text-slate-300">
                <MapPin size={15} className="text-cyan-400 shrink-0" />
                <span>{companyInfo.headquarters}</span>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Mail size={15} className="text-cyan-400 shrink-0" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-cyan-300 transition-colors">
                  {companyInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-slate-300">
                <Phone size={15} className="text-cyan-400 shrink-0" />
                <a href={`tel:${companyInfo.phone}`} className="hover:text-cyan-300 transition-colors">
                  {companyInfo.phone}
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-navy-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                aria-label="GitHub Profile"
              >
                <Github size={17} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-navy-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={17} />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-navy-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 transition-all"
                aria-label="Twitter Profile"
              >
                <Twitter size={17} />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-white mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-cyan-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-cyan-400 transition-colors">About Attar Projects</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-cyan-400 transition-colors">Specialized Services</Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-cyan-400 transition-colors">Case Studies & Projects</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-cyan-400 transition-colors">Contact Engineering</Link>
              </li>
            </ul>
          </div>

          {/* Key Engineering Services */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-white mb-4">
              Solutions
            </h4>
            <ul className="space-y-2.5 text-sm">
              {servicesData.slice(0, 5).map((srv) => (
                <li key={srv.id}>
                  <Link 
                    to={`/services#${srv.id}`} 
                    className="hover:text-cyan-400 transition-colors truncate block"
                  >
                    {srv.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Tech Briefing */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase text-white mb-4">
              Architecture Digest
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Bi-weekly technical dispatches on distributed systems, AI workflows, and cloud optimization.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs">
                <CheckCircle2 size={16} />
                <span>Subscribed! Check your inbox soon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="architect@tech.com"
                    className="w-full px-3.5 py-2 rounded-xl bg-navy-900 border border-slate-700 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-white placeholder-slate-500 text-xs outline-none transition-all"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 px-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-navy-950 text-xs font-bold transition-all flex items-center justify-center"
                    aria-label="Subscribe"
                  >
                    <Send size={12} />
                  </button>
                </div>
                <span className="text-[10px] text-slate-500 block">No spam. One-click unsubscribe at any time.</span>
              </form>
            )}

            <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck size={16} className="text-cyan-400" />
              <span>SOC2 Type II Certified Process</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Attar Projects Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Security Whitepaper</span>
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="flex items-center gap-1.5 text-cyan-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Systems Online
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
