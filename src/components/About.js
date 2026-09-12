import React from 'react';
import {
  Sparkles,
  Zap,
  ShieldCheck,
  Code2,
  FileCode,
  Volume2,
  Activity,
  Layers,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';

function About() {

  const featureCards = [
    {
      icon: <Layers className="h-6 w-6 text-indigo-500" />,
      title: 'Advanced Case Converters',
      desc: 'Instant 1-click transformations: UPPERCASE, lowercase, Title Case, Sentence Case, camelCase, snake_case, kebab-case, and PascalCase.',
      tags: ['Case Tools', 'Formatters'],
      gradient: 'from-indigo-500/10 to-blue-500/10 border-indigo-500/20',
    },
    {
      icon: <Sparkles className="h-6 w-6 text-cyan-500" />,
      title: 'Text Hygiene & Sanitization',
      desc: 'Clean whitespace, collapse empty lines, remove duplicate rows, strip HTML tags, and sort lines alphabetically with surgical precision.',
      tags: ['Deduplication', 'Cleaner'],
      gradient: 'from-cyan-500/10 to-teal-500/10 border-cyan-500/20',
    },
    {
      icon: <Code2 className="h-6 w-6 text-purple-500" />,
      title: 'Smart Extract & Dev Utilities',
      desc: 'Extract emails, URLs, and phone numbers in seconds. Generate SEO URL slugs, encode/decode Base64, and prettify raw JSON payloads.',
      tags: ['Regex', 'Base64', 'JSON'],
      gradient: 'from-purple-500/10 to-pink-500/10 border-purple-500/20',
    },
    {
      icon: <Activity className="h-6 w-6 text-emerald-500" />,
      title: 'Live Real-Time Analytics',
      desc: 'Track words, characters, sentences, paragraphs, reading time, speaking duration, top keyword density, and live social media limit bars (X/Twitter, SEO).',
      tags: ['Counters', 'SEO Metrics'],
      gradient: 'from-emerald-500/10 to-teal-500/10 border-emerald-500/20',
    },
    {
      icon: <FileCode className="h-6 w-6 text-amber-500" />,
      title: 'Live Markdown & Split-View',
      desc: 'Preview GitHub-flavored Markdown in real time. Switch between raw editor mode, formatted preview, and side-by-side split view on desktop.',
      tags: ['Markdown', 'Split View'],
      gradient: 'from-amber-500/10 to-orange-500/10 border-amber-500/20',
    },
    {
      icon: <Volume2 className="h-6 w-6 text-rose-500" />,
      title: 'Voice Synthesizer & Export',
      desc: 'Listen to your text with browser SpeechSynthesis. Export your transformed content directly to .txt or .md files, or copy with 1 click.',
      tags: ['TTS Speech', 'Export'],
      gradient: 'from-rose-500/10 to-pink-500/10 border-rose-500/20',
    },
  ];

  const highlights = [
    'Zero backend dependencies — 100% private, client-side processing in your browser',
    'Automatic draft persistence in localStorage so you never lose your edits',
    'Full multi-level Undo/Redo history stack with shortcut keybindings',
    'Fluid responsive design crafted for mobile, tablet, and widescreen setups',
  ];

  return (
    <div className="space-y-10 animate-fade-in pb-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl glass-panel p-8 sm:p-12 border-slate-200/80 dark:border-slate-800/80">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 h-48 w-48 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 h-48 w-48 rounded-full bg-gradient-to-tr from-cyan-500/20 to-emerald-500/20 blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-3 mb-5">
            <BrandLogo size={44} showText={false} />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
              <Zap className="h-3.5 w-3.5" />
              Next-Gen Text Transformation Engine
            </div>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Supercharge your writing & code with{' '}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-500 to-cyan-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-purple-300 dark:to-cyan-300">
              TextVerse
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            TextVerse is an all-in-one modern text utility studio designed for developers, copywriters, students, and content creators. Clean messy data, convert cases, extract sensitive patterns, inspect keyword metrics, and render live markdown with blazing speed.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/home"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm btn-gradient-primary shadow-lg"
            >
              <span>Open Text Studio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">
            Engineered for Pure Productivity
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Everything you need for comprehensive text manipulation in a single sleek dashboard.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featureCards.map((card, idx) => (
            <article
              key={idx}
              className={`rounded-2xl glass-panel p-6 border transition-all duration-300 hover:scale-[1.02] ${card.gradient}`}
            >
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200/60 dark:border-slate-700/60">
                  {card.icon}
                </div>
                <div className="flex gap-1.5">
                  {card.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="font-display text-lg font-bold mt-4 mb-1.5 text-slate-900 dark:text-white">
                {card.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {card.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Privacy & Guarantee Banner */}
      <section className="rounded-2xl glass-panel p-6 sm:p-8 border-indigo-500/20 bg-gradient-to-r from-indigo-500/5 via-purple-500/5 to-cyan-500/5">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-500/30">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-display text-xl font-bold">Privacy-First Architecture</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              Your sensitive text never leaves your device. All calculations, regex extractions, and conversions run entirely client-side in your web browser.
            </p>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
