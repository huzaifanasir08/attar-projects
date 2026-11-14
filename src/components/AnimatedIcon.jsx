import React from 'react';
import { 
  Cloud, 
  Code2, 
  Cpu, 
  Terminal, 
  ShieldCheck, 
  Layout, 
  Server, 
  Database, 
  Zap, 
  Layers, 
  ArrowRight, 
  CheckCircle, 
  Sparkles,
  GitBranch,
  Lock,
  Globe,
  Radio,
  Workflow
} from 'lucide-react';

const iconMap = {
  Cloud,
  Code2,
  Cpu,
  Terminal,
  ShieldCheck,
  Layout,
  Server,
  Database,
  Zap,
  Layers,
  ArrowRight,
  CheckCircle,
  Sparkles,
  GitBranch,
  Lock,
  Globe,
  Radio,
  Workflow
};

export default function AnimatedIcon({ 
  name = 'Sparkles', 
  className = '', 
  size = 24, 
  pulse = false, 
  spin = false,
  float = false,
  variant = 'cyan'
}) {
  const IconComponent = iconMap[name] || Sparkles;

  const colorVariants = {
    cyan: 'text-cyan-400 drop-shadow-[0_0_12px_rgba(0,229,255,0.6)]',
    blue: 'text-blue-400 drop-shadow-[0_0_12px_rgba(59,130,246,0.6)]',
    purple: 'text-purple-400 drop-shadow-[0_0_12px_rgba(168,85,247,0.6)]',
    emerald: 'text-emerald-400 drop-shadow-[0_0_12px_rgba(16,185,129,0.6)]',
    amber: 'text-amber-400 drop-shadow-[0_0_12px_rgba(245,158,11,0.6)]',
    white: 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]',
  };

  const animationClass = spin 
    ? 'animate-spin-slow' 
    : float 
    ? 'animate-float' 
    : pulse 
    ? 'animate-pulse' 
    : '';

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Subtle glowing halo */}
      <span className="absolute inset-0 rounded-full bg-cyan-500/10 blur-md pointer-events-none" />
      <IconComponent 
        size={size} 
        className={`relative transition-transform duration-300 transform group-hover:scale-110 ${colorVariants[variant] || colorVariants.cyan} ${animationClass}`} 
      />
    </div>
  );
}

