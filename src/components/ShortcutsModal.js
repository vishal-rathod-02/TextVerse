import React, { useEffect } from 'react';
import { X, Command, Sparkles } from 'lucide-react';

export default function ShortcutsModal({ isOpen, onClose }) {

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const shortcuts = [
    {
      category: 'History & Editing',
      items: [
        { keys: ['Ctrl', 'Z'], desc: 'Undo last transformation' },
        { keys: ['Ctrl', 'Y'], desc: 'Redo previously undone change' },
        { keys: ['Ctrl', 'Shift', 'C'], desc: 'Copy current text to clipboard' },
        { keys: ['Ctrl', 'Shift', 'K'], desc: 'Clear all text content' },
      ],
    },
    {
      category: 'Case Transformations',
      items: [
        { keys: ['Ctrl', 'Shift', 'U'], desc: 'Convert text to UPPERCASE' },
        { keys: ['Ctrl', 'Shift', 'L'], desc: 'Convert text to lowercase' },
        { keys: ['Ctrl', 'Shift', 'T'], desc: 'Convert text to Title Case' },
      ],
    },
    {
      category: 'Smart Utilities',
      items: [
        { keys: ['Ctrl', 'Shift', 'S'], desc: 'Remove redundant whitespace' },
        { keys: ['Ctrl', 'Shift', 'F'], desc: 'Toggle Search & Replace bar' },
        { keys: ['Esc'], desc: 'Close modals & popups' },
      ],
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-xl glass-panel p-6 sm:p-7 shadow-2xl relative animate-scale-in border-slate-300/80 dark:border-slate-700/80 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <Command className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-display tracking-tight">Keyboard Shortcuts</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Boost your text editing speed</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Shortcuts Categories */}
        <div className="mt-5 space-y-6">
          {shortcuts.map((group) => (
            <div key={group.category}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2.5 flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                {group.category}
              </h3>
              <div className="grid gap-2">
                {group.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/50 hover:bg-slate-100/80 dark:hover:bg-slate-800 transition-colors"
                  >
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {item.desc}
                    </span>
                    <div className="flex items-center gap-1">
                      {item.keys.map((key, kIdx) => (
                        <kbd
                          key={kIdx}
                          className="px-2 py-1 text-xs font-mono font-semibold rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 shadow-sm text-slate-800 dark:text-slate-200"
                        >
                          {key}
                        </kbd>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer tip */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-center">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Press <kbd className="px-1.5 py-0.5 font-mono text-[10px] rounded bg-slate-200 dark:bg-slate-800">Esc</kbd> anytime to dismiss this cheat sheet
          </p>
        </div>
      </div>
    </div>
  );
}
