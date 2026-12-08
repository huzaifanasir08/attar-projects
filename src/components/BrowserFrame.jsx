import React, { useState } from 'react';
import { ImageOff, Lock } from 'lucide-react';

/**
 * A screenshot shown inside a minimal browser window.
 * Falls back to a branded placeholder if the image is missing.
 */
export default function BrowserFrame({
  src,
  alt,
  url,
  accent = '#00e5ff',
  className = '',
  imgClassName = '',
  aspect = 'aspect-[16/10]',
  compact = false,
  eager = false,
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      dir="ltr"
      className={`rounded-xl overflow-hidden border border-slate-700/70 bg-[#0b1220] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)] ${className}`}
    >
      <div className={`flex items-center gap-2 bg-[#111a2b] border-b border-slate-800 ${compact ? 'px-2.5 py-1.5' : 'px-3.5 py-2.5'}`}>
        <div className="flex gap-1.5 shrink-0">
          <span className={`${compact ? 'w-2 h-2' : 'w-2.5 h-2.5'} rounded-full bg-[#ff5f57]`} />
          <span className={`${compact ? 'w-2 h-2' : 'w-2.5 h-2.5'} rounded-full bg-[#febc2e]`} />
          <span className={`${compact ? 'w-2 h-2' : 'w-2.5 h-2.5'} rounded-full bg-[#28c840]`} />
        </div>
        {url && !compact && (
          <div className="flex-1 min-w-0 flex items-center gap-1.5 rounded-md bg-[#0a101c] border border-slate-800 px-2.5 py-1 text-[11px] font-mono text-slate-400">
            <Lock size={10} className="text-emerald-400 shrink-0" />
            <span className="truncate">{url}</span>
          </div>
        )}
      </div>

      <div className={`relative ${aspect} overflow-hidden bg-[#0b1220]`}>
        {!failed && src ? (
          <img
            src={src}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            onError={() => setFailed(true)}
            className={`absolute inset-0 w-full h-full object-cover object-top ${imgClassName}`}
          />
        ) : (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-slate-400"
            style={{ background: `radial-gradient(circle at 30% 20%, ${accent}33, transparent 60%), #0b1220` }}
          >
            <ImageOff size={22} />
            <span className="text-xs font-semibold">{alt}</span>
          </div>
        )}
      </div>
    </div>
  );
}
