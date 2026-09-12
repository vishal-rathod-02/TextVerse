import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FileText, Info, Sun, Moon, Keyboard } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Navbar({ mode, togglemode, onOpenShortcuts }) {
  const isDark = mode === 'dark';

  const navLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 shrink-0 ${
      isActive
        ? 'bg-gradient-to-r from-indigo-500/15 via-purple-500/15 to-cyan-500/15 text-indigo-600 dark:text-cyan-400 shadow-sm border border-indigo-500/20 dark:border-cyan-500/20'
        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/75 dark:bg-slate-950/75 backdrop-blur-xl transition-colors duration-300 w-full overflow-hidden">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 gap-2">
        {/* Brand Logo & Tag */}
        <div className="flex items-center shrink-0">
          <Link
            to="/home"
            className="group flex items-center gap-2 transition-transform duration-200 hover:scale-[1.02]"
          >
            <BrandLogo size={32} />
          </Link>
        </div>

        {/* Navigation & Controls */}
        <nav aria-label="Main Navigation" className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <div className="flex items-center gap-1 sm:gap-2">
            <NavLink className={navLinkClass} to="/home">
              <FileText className="h-4 w-4" />
              <span>Editor</span>
            </NavLink>
            <NavLink className={navLinkClass} to="/about">
              <Info className="h-4 w-4" />
              <span>Guide</span>
            </NavLink>
          </div>

          {/* Divider */}
          <div className="hidden h-5 w-px bg-slate-200 dark:bg-slate-800 sm:block" />

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Shortcuts Modal Trigger */}
            <button
              type="button"
              onClick={onOpenShortcuts}
              className="inline-flex items-center justify-center p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700/80 transition-all hover:scale-105 active:scale-95"
              title="Keyboard Shortcuts (Ctrl+/)"
            >
              <Keyboard className="h-4 w-4 text-indigo-500 dark:text-cyan-400" />
              <span className="hidden md:inline ml-1.5">Shortcuts</span>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={togglemode}
              className={`relative flex h-8 w-14 sm:h-9 sm:w-16 items-center rounded-full p-1 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 shrink-0 ${
                isDark
                  ? 'bg-slate-800 border border-slate-700 shadow-inner'
                  : 'bg-slate-200 border border-slate-300 shadow-inner'
              }`}
              aria-label="Toggle dark mode"
              title={`Switch to ${isDark ? 'Light' : 'Dark'} mode`}
            >
              <div
                className={`flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full transition-transform duration-300 shadow-md ${
                  isDark
                    ? 'translate-x-6 sm:translate-x-7 bg-indigo-500 text-white'
                    : 'translate-x-0 bg-white text-amber-500'
                }`}
              >
                {isDark ? <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> : <Sun className="h-3.5 w-3.5 sm:h-4 sm:w-4" />}
              </div>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
