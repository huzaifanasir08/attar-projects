import React from 'react';

export default function TechGridBackground({ children, className = "", variant = "standard" }) {
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      {/* Background Dark Layer */}
      <div className="absolute inset-0 bg-[#040711] pointer-events-none" />

      {/* High-tech Subtle Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      {/* Cyber Circuit Accent Dots */}
      <div className="absolute inset-0 bg-circuit-pattern opacity-30 pointer-events-none" />

      {/* Ambient Glowing Orbs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/15 rounded-full blur-[128px] pointer-events-none animate-glow-pulse" />
      <div className="absolute top-1/3 -right-40 w-[30rem] h-[30rem] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 left-1/4 w-[28rem] h-[28rem] bg-purple-600/10 rounded-full blur-[150px] pointer-events-none animate-glow-pulse" />

      {/* Vignette border gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/60 via-transparent to-navy-950 pointer-events-none" />

      {/* Foreground Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

