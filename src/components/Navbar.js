import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FileText, Info, Sun, Moon, Keyboard, ChevronRight } from 'lucide-react';
import BrandLogo from './BrandLogo';

const MOBILE_LINKS = [
  {
    to: '/home',
    label: 'Editor',
    desc: 'Transform & analyze text',
    icon: FileText,
    gradient: 'from-indigo-500 to-cyan-500',
  },
  {
    to: '/about',
    label: 'Guide',
    desc: 'Features & how-to',
    icon: Info,
    gradient: 'from-purple-500 to-pink-500',
  },
];

export default function Navbar({ mode, togglemode, onOpenShortcuts }) {
  const isDark = mode === 'dark';
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const panelRef = useRef(null);
  const buttonRef = useRef(null);

  const close = useCallback(() => setOpen(false), []);

  // Close on route change
  useEffect(() => {
    close();
  }, [location.pathname, close]);

  // Close on Escape (no scroll-lock: menu is a small dropdown)
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  // Close when resizing up to desktop
  useEffect(() => {
    if (!open) return;
    const onResize = () => {
      if (window.innerWidth >= 768) close();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [open, close]);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => {
      if (
        panelRef.current &&
        !panelRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        close();
      }
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('touchstart', onPointer);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('touchstart', onPointer);
    };
  }, [open, close]);

  const desktopLinkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-indigo-500/15 via-purple-500/15 to-cyan-500/15 text-indigo-600 dark:text-cyan-400 shadow-sm border border-indigo-500/20 dark:border-cyan-500/20'
        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60 border border-transparent'
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `group flex items-center gap-3 w-full px-3.5 py-3 rounded-2xl text-left transition-all duration-200 active:scale-[0.98] ${
      open ? 'animate-slide-up' : ''
    } ${
      isActive
        ? 'bg-gradient-to-r from-indigo-500/15 via-purple-500/15 to-cyan-500/15 border border-indigo-500/25 dark:border-cyan-500/25 shadow-sm'
        : 'border border-transparent hover:bg-slate-100/90 dark:hover:bg-slate-800/70'
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/75 dark:bg-slate-950/75 backdrop-blur-xl transition-colors duration-300 w-full">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 gap-2">
          {/* Brand */}
          <div className="flex items-center min-w-0">
            <Link
              to="/home"
              onClick={close}
              className="group flex items-center gap-2 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
              aria-label="TextVerse home"
            >
              <BrandLogo size={32} />
            </Link>
          </div>

          {/* Desktop nav */}
          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2">
              <NavLink className={desktopLinkClass} to="/home">
                <FileText className="h-4 w-4" />
                <span>Editor</span>
              </NavLink>
              <NavLink className={desktopLinkClass} to="/about">
                <Info className="h-4 w-4" />
                <span>Guide</span>
              </NavLink>
            </div>

            <div className="h-5 w-px bg-slate-200 dark:bg-slate-800" aria-hidden="true" />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenShortcuts}
                className="inline-flex items-center justify-center px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700/80 border border-slate-200 dark:border-slate-700/80 transition-all hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
                title="Keyboard Shortcuts (Ctrl+/)"
              >
                <Keyboard className="h-4 w-4 text-indigo-500 dark:text-cyan-400" />
                <span className="ml-1.5">Shortcuts</span>
              </button>

              <ThemeToggle isDark={isDark} onToggle={togglemode} />
            </div>
          </nav>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <ThemeToggle isDark={isDark} onToggle={togglemode} compact />

            {/* Modern hamburger */}
            <button
              ref={buttonRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={`relative inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 active:scale-95 ${
                open
                  ? 'bg-gradient-to-br from-indigo-500 to-cyan-500 border-transparent text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700/80 hover:bg-slate-200 dark:hover:bg-slate-700/80'
              }`}
            >
              <span className="relative block h-4 w-5" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0 block h-0.5 w-5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? 'top-[7px] rotate-45 bg-white' : 'bg-current'
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] block h-0.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? 'w-0 opacity-0' : 'w-5 opacity-100 bg-current'
                  }`}
                />
                <span
                  className={`absolute left-0 top-[14px] block h-0.5 w-5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? 'top-[7px] -rotate-45 bg-white' : 'bg-current'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Mobile dropdown panel */}
        <div
          className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? 'max-h-[320px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
          }`}
        >
          <div className="px-3 pb-4 pt-1">
            <div
              ref={panelRef}
              id="mobile-nav-menu"
              role="menu"
              aria-hidden={!open}
              className={`rounded-2xl border border-slate-200/80 dark:border-slate-700/60 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl shadow-glass dark:shadow-glass-dark p-2 transition-all duration-300 origin-top ${
                open ? 'scale-100 translate-y-0' : 'scale-[0.98] -translate-y-2'
              }`}
            >
              {/* Links */}
              <div className="flex flex-col gap-1">
                {MOBILE_LINKS.map((link, i) => {
                  const Icon = link.icon;
                  return (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    role="menuitem"
                    tabIndex={open ? 0 : -1}
                    onClick={close}
                    className={mobileLinkClass}
                    style={
                      open
                        ? { animationDelay: `${i * 70}ms`, animationFillMode: 'both' }
                        : undefined
                    }
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${link.gradient} text-white shadow-md`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-sm font-bold text-slate-900 dark:text-white leading-tight">
                        {link.label}
                      </span>
                      <span className="block text-xs text-slate-500 dark:text-slate-400 leading-tight truncate">
                        {link.desc}
                      </span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-active:translate-x-0.5" />
                  </NavLink>
                  );
                })}
              </div>

              {/* Touch hint — Esc / Ctrl shortcuts are desktop-only */}
              <p className="px-2 pt-2.5 pb-1 text-center text-[11px] text-slate-400 dark:text-slate-500">
                Tap outside to close
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile scrim */}
      <div
        aria-hidden="true"
        onClick={close}
        className={`fixed inset-0 z-40 md:hidden bg-slate-950/30 dark:bg-black/50 backdrop-blur-[2px] transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />
    </>
  );
}

function ThemeToggle({ isDark, onToggle, compact = false }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`relative flex items-center rounded-full p-1 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 shrink-0 active:scale-95 ${
        compact ? 'h-10 w-[52px] px-1' : 'h-9 w-16'
      } ${
        isDark
          ? 'bg-slate-800 border border-slate-700 shadow-inner'
          : 'bg-slate-200 border border-slate-300 shadow-inner'
      }`}
      aria-label="Toggle dark mode"
      aria-pressed={isDark}
      title={`Switch to ${isDark ? 'Light' : 'Dark'} mode`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-1 flex items-center justify-between px-1.5 text-[10px] transition-opacity duration-300 ${
          compact ? 'hidden' : ''
        }`}
      >
        <Sun className={`h-3 w-3 ${isDark ? 'text-slate-500' : 'text-amber-500'}`} />
        <Moon className={`h-3 w-3 ${isDark ? 'text-indigo-300' : 'text-slate-400'}`} />
      </span>
      <div
        className={`flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-md ${
          isDark
            ? `${compact ? 'translate-x-[14px]' : 'translate-x-6'} bg-indigo-500 text-white shadow-glow-indigo`
            : 'translate-x-0 bg-white text-amber-500'
        } ${compact ? 'h-[30px] w-[30px]' : ''}`}
      >
        {isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      </div>
    </button>
  );
}
