import React from 'react';

export default function BrandLogo({
  size = 36,
  showText = true,
  showTagline = true,
  className = '',
}) {
  return (
    <div className={`flex items-center gap-2 sm:gap-2.5 shrink-0 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 128 128"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="brandLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
          <linearGradient id="brandLogoAccent" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#818CF8" />
          </linearGradient>
          <filter id="brandLogoGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Squircle Badge */}
        <rect
          width="128"
          height="128"
          rx="32"
          className="fill-slate-900 stroke-slate-700/80 dark:stroke-slate-700/60 shadow-lg"
          strokeWidth="3"
        />

        {/* Ambient Glow */}
        <circle cx="64" cy="64" r="40" fill="url(#brandLogoGrad)" opacity="0.2" filter="url(#brandLogoGlow)" />

        {/* T-Bar */}
        <path
          d="M 28 34 C 28 30 32 26 36 26 L 92 26 C 96 26 100 30 100 34 C 100 38 96 42 92 42 L 36 42 C 32 42 28 38 28 34 Z"
          fill="url(#brandLogoAccent)"
        />

        {/* V-Stem */}
        <path
          d="M 44 42 L 64 98 C 65.5 101.5 70.5 101.5 72 98 L 92 42 C 93.5 38 89.5 34 85 36 L 68 84 L 51 36 C 46.5 34 42.5 38 44 42 Z"
          fill="url(#brandLogoGrad)"
          filter="url(#brandLogoGlow)"
        />

        {/* Star Sparkle */}
        <path
          d="M 94 22 Q 94 30 102 30 Q 94 30 94 38 Q 94 30 86 30 Q 94 30 94 22 Z"
          fill="#38BDF8"
        />
      </svg>

      {showText && (
        <div className="flex flex-col justify-center min-w-0">
          <span className="font-display text-base sm:text-lg font-extrabold tracking-tight leading-tight bg-gradient-to-r from-indigo-600 via-purple-500 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-300 dark:to-cyan-300 truncate">
            TextVerse
          </span>
          {showTagline && (
            <span className="text-[9px] sm:text-[10px] font-medium tracking-wide text-slate-500 dark:text-slate-400 leading-none mt-0.5 truncate hidden xs:inline-block sm:inline-block">
              Smart Text Utility Suite
            </span>
          )}
        </div>
      )}
    </div>
  );
}
