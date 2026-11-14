import React from 'react';
import { Sparkles } from 'lucide-react';

export default function SectionHeading({ 
  badge, 
  title, 
  subtitle, 
  align = 'center', 
  badgeIcon = Sparkles,
  badgeColor = 'cyan'
}) {
  const BadgeIcon = badgeIcon;

  const alignClasses = {
    center: 'text-center items-center',
    left: 'text-left items-start',
    right: 'text-right items-end',
  };

  return (
    <div className={`flex flex-col mb-12 md:mb-16 ${alignClasses[align] || alignClasses.center}`}>
      {badge && (
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 shadow-[0_0_15px_rgba(0,229,255,0.15)] mb-4">
          <BadgeIcon size={14} className="text-cyan-400 animate-spin-slow" />
          <span>{badge}</span>
        </div>
      )}

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
        {title}
      </h2>

      {subtitle && (
        <p className="max-w-2xl text-base sm:text-lg text-slate-300 font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

