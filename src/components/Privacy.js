import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  Database,
  Cpu,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
  HardDrive,
} from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Privacy() {
  const privacyPillars = [
    {
      icon: <EyeOff className="h-5 w-5 text-indigo-500" />,
      title: 'Zero Remote Data Transmission',
      desc: 'When you paste or type text into TextVerse, all case conversions, regex extractions, and calculations happen purely inside your browser memory (RAM). Nothing is sent over the network.',
    },
    {
      icon: <HardDrive className="h-5 w-5 text-cyan-500" />,
      title: 'Local Storage Drafts',
      desc: 'To prevent accidental work loss, TextVerse saves your active draft and theme preference in your browser localStorage. This data stays entirely on your local machine and can be cleared in 1 click.',
    },
    {
      icon: <Cpu className="h-5 w-5 text-purple-500" />,
      title: 'On-Device Speech Synthesis',
      desc: 'The "Read Aloud" tool utilizes the standard Web Speech API provided natively by your operating system and web browser. No audio recordings are transmitted or stored.',
    },
    {
      icon: <Lock className="h-5 w-5 text-emerald-500" />,
      title: 'Zero Third-Party Trackers',
      desc: 'TextVerse contains no advertising networks, no telemetry trackers, and no tracking cookies. We respect your digital privacy unconditionally.',
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-12 max-w-4xl mx-auto">
      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-3xl glass-panel p-6 sm:p-10 border-slate-200/80 dark:border-slate-800/80">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 h-40 w-40 rounded-full bg-gradient-to-br from-emerald-500/20 to-indigo-500/20 blur-2xl pointer-events-none" />

        <div className="relative z-10">
          <Link
            to="/home"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-cyan-400 transition-colors mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Editor</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-500/30">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                Privacy Policy
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Last revised: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Pledge Banner */}
      <section className="rounded-2xl glass-panel p-5 sm:p-6 border-emerald-500/20 bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-cyan-500/5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-2">
          <Lock className="h-4 w-4" />
          <span>Our Privacy Commitment</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          At TextVerse, privacy isn&apos;t an afterthought — it is the fundamental core of our architecture. Because TextVerse operates entirely on the client-side, we have no backend database to collect or store your personal text.
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>No account required</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>No data collection or logging</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>No advertising tracking</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>Works 100% locally in your browser</span>
          </div>
        </div>
      </section>

      {/* Pillars Grid */}
      <section className="grid gap-4 sm:grid-cols-2">
        {privacyPillars.map((pillar, idx) => (
          <article
            key={idx}
            className="rounded-2xl glass-panel p-5 sm:p-6 border-slate-200/80 dark:border-slate-800/80 flex flex-col justify-between"
          >
            <div>
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 w-fit mb-3 border border-slate-200/60 dark:border-slate-700/60">
                {pillar.icon}
              </div>
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                {pillar.title}
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          </article>
        ))}
      </section>

      {/* Local Storage & Control */}
      <section className="rounded-2xl glass-panel p-5 sm:p-6 border-slate-200/80 dark:border-slate-800/80">
        <h2 className="font-display text-base sm:text-lg font-bold flex items-center gap-2">
          <Database className="h-4 w-4 text-cyan-500" />
          <span>How to Wipe Your Data</span>
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          You have full control over your browser storage. You can instantly erase all saved text by clicking the <strong>&quot;Clear Text&quot;</strong> button in the studio or clearing your browser cookies and site data for this domain.
        </p>
      </section>

      {/* Footer Branding Note */}
      <div className="pt-4 text-center">
        <BrandLogo size={28} className="justify-center mb-2" />
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Built with transparent, client-side privacy standards.
        </p>
      </div>
    </div>
  );
}
