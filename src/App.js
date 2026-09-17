import './App.css';
import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Textform from './components/Textform';
import Alert from './components/Alert';
import About from './components/About';
import Terms from './components/Terms';
import Privacy from './components/Privacy';
import NotFound from './components/NotFound';
import ErrorBoundary from './components/ErrorBoundary';
import ShortcutsModal from './components/ShortcutsModal';
import BrandLogo from './components/BrandLogo';

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Link,
  useLocation,
} from 'react-router-dom';

// Reset scroll on route change + smooth back-to-top that works on every route
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const scrollToTop = () => {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
};

function App() {
  const [mode, setMode] = useState(() => {
    try {
      const savedTheme = localStorage.getItem('textVerseTheme');
      if (savedTheme) return savedTheme;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch (e) {
      return 'dark';
    }
  });

  const [alert, setAlert] = useState(null);
  const [showShortcuts, setShowShortcuts] = useState(false);

  const showAlert = (message, type = 'Success') => {
    setAlert({
      msg: message,
      type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 2400);
  };

  useEffect(() => {
    try {
      localStorage.setItem('textVerseTheme', mode);
    } catch (e) {}

    const root = document.documentElement;
    if (mode === 'dark') {
      root.classList.add('dark');
      document.body.className = 'bg-ambient-dark text-slate-100 min-h-screen';
    } else {
      root.classList.remove('dark');
      document.body.className = 'bg-ambient-light text-slate-900 min-h-screen';
    }
  }, [mode]);

  // Dismiss the boot splash once the app has mounted (min display so branding reads)
  useEffect(() => {
    const showTimer = setTimeout(() => {
      const loader = document.getElementById('app-loader');
      if (!loader) return;
      loader.classList.add('app-loader-hide');
      setTimeout(() => loader.remove(), 500);
    }, 900);
    return () => clearTimeout(showTimer);
  }, []);

  const togglemode = () => {
    if (mode === 'light') {
      setMode('dark');
      showAlert('Dark mode enabled', 'Success');
    } else {
      setMode('light');
      showAlert('Light mode enabled', 'Success');
    }
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen flex flex-col justify-between selection:bg-indigo-500 selection:text-white w-full max-w-full overflow-x-hidden">
        {/* Sticky Header */}
        <Navbar
          mode={mode}
          togglemode={togglemode}
          onOpenShortcuts={() => setShowShortcuts(true)}
        />

        {/* Floating Toast Notification */}
        <Alert alert={alert} onClose={() => setAlert(null)} mode={mode} />

        {/* Keyboard Shortcuts Modal */}
        <ShortcutsModal
          isOpen={showShortcuts}
          onClose={() => setShowShortcuts(false)}
        />

        {/* Main Content Area with Error Boundary */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 min-w-0">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Navigate to="/home" replace />} />
              <Route path="/about" element={<About mode={mode} />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route
                path="/home"
                element={
                  <Textform
                    heading="Text Transformation Studio"
                    mode={mode}
                    showalert={showAlert}
                  />
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ErrorBoundary>
        </main>

        {/* Graceful Footer */}
        <footer className="mt-12 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/40 dark:bg-slate-950/40 backdrop-blur py-8">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 lg:px-8 md:flex-row">
            {/* Brand & Version Info */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <BrandLogo size={26} showText={true} showTagline={false} />
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-500/10 dark:bg-indigo-400/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                v2.0 Pro
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500">
                © {new Date().getFullYear()} • 100% Private & Client-Side
              </span>
            </div>

            {/* Navigation & Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
              <Link to="/home" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors">
                Editor
              </Link>
              <Link to="/about" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors">
                Guide & Features
              </Link>
              <Link to="/privacy" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors">
                Terms of Service
              </Link>
              <button
                onClick={() => setShowShortcuts(true)}
                className="hidden sm:inline hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
              >
                Shortcuts
              </button>
              <button
                type="button"
                onClick={scrollToTop}
                className="text-slate-400 hover:text-indigo-500 transition-colors"
                aria-label="Back to top"
              >
                ↑ Top
              </button>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
