import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft, Home } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function NotFound() {
  return (
    <div className="min-h-[55vh] flex items-center justify-center p-4 animate-fade-in">
      <div className="max-w-md w-full glass-panel p-8 sm:p-10 text-center relative overflow-hidden border-slate-300 dark:border-slate-700/80">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 h-32 w-32 rounded-full bg-indigo-500/10 blur-2xl pointer-events-none" />

        <div className="h-16 w-16 rounded-3xl bg-gradient-to-tr from-indigo-500/20 to-cyan-500/20 text-indigo-500 dark:text-cyan-400 mx-auto flex items-center justify-center mb-5 border border-indigo-500/30">
          <Compass className="h-8 w-8 animate-pulse-subtle" />
        </div>

        <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-cyan-400">
          404 Error
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight mt-1 mb-2 text-slate-900 dark:text-white">
          Page Not Found
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xs mx-auto">
          The text utility or page URL you requested does not exist or has been relocated.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/home"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold btn-gradient-primary shadow-lg shadow-indigo-500/20"
          >
            <Home className="h-4 w-4" />
            <span>Go to Editor</span>
          </Link>
          <Link
            to="/about"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold btn-glass-subtle"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>View Guide</span>
          </Link>
        </div>

        <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-center">
          <BrandLogo size={24} showTagline={false} />
        </div>
      </div>
    </div>
  );
}
