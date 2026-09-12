import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, ShieldCheck, FileText, ArrowLeft, CheckCircle2 } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Terms() {
  const sections = [
    {
      title: '1. Acceptance of Terms',
      content:
        'By accessing and using TextVerse, you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please discontinue use of the application.',
    },
    {
      title: '2. Client-Side Utility Service',
      content:
        'TextVerse provides browser-based text transformation, cleaning, regex extraction, formatting, and analysis tools. All operations run directly inside your client web browser with zero remote processing.',
    },
    {
      title: '3. Intellectual Property & Your Content',
      content:
        'You retain 100% ownership and copyright over any text, data, or code you process through TextVerse. We do not claim any rights, access, or ownership over your content.',
    },
    {
      title: '4. Permissible & Responsible Use',
      content:
        'You agree to use TextVerse in compliance with applicable local and international laws. You may not use the application to process or generate unlawful, harmful, or malicious code.',
    },
    {
      title: '5. Disclaimer of Warranties',
      content:
        'TextVerse is provided "as is" and "as available" without warranties of any kind, whether express or implied. While we strive for accuracy, you are encouraged to verify important text transformations.',
    },
    {
      title: '6. Updates to Terms',
      content:
        'We reserve the right to modify these terms as TextVerse evolves. Continued use of the service following any updates constitutes acceptance of the modified terms.',
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-12 max-w-4xl mx-auto">
      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-3xl glass-panel p-6 sm:p-10 border-slate-200/80 dark:border-slate-800/80">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 h-40 w-40 rounded-full bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 blur-2xl pointer-events-none" />

        <div className="relative z-10">
          <Link
            to="/home"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-cyan-400 transition-colors mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Editor</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-500/30">
              <Scale className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                Terms of Service
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Last revised: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Summary Highlights */}
      <section className="rounded-2xl glass-panel p-5 sm:p-6 border-indigo-500/20 bg-gradient-to-r from-indigo-500/5 via-cyan-500/5 to-purple-500/5">
        <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-400 mb-3 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4" />
          <span>Key Principles in Plain English</span>
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>Your text never leaves your device</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>Free for personal and commercial use</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>No account or sign-in required</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>100% Client-side processing</span>
          </div>
        </div>
      </section>

      {/* Terms Sections */}
      <section className="space-y-4">
        {sections.map((item, idx) => (
          <article
            key={idx}
            className="rounded-2xl glass-panel p-5 sm:p-6 border-slate-200/80 dark:border-slate-800/80"
          >
            <h2 className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="h-4 w-4 text-indigo-500" />
              <span>{item.title}</span>
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {item.content}
            </p>
          </article>
        ))}
      </section>

      {/* Footer Branding Note */}
      <div className="pt-4 text-center">
        <BrandLogo size={28} className="justify-center mb-2" />
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Questions about these terms? TextVerse is built as a transparent, client-side developer utility.
        </p>
      </div>
    </div>
  );
}
