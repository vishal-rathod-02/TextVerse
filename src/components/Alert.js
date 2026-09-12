import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

function Alert({ alert, onClose, mode }) {
  if (!alert) return null;

  const isSuccess = alert.type === 'Success';
  const isFailed = alert.type === 'Failed' || alert.type === 'Error';

  return (
    <aside
      aria-label="Notification alert"
      className="fixed top-20 right-4 sm:right-8 z-50 flex items-center gap-3 px-4 py-3.5 rounded-2xl glass-panel shadow-2xl animate-slide-up border transition-all duration-300 max-w-md border-indigo-500/30"
    >
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
          isSuccess
            ? 'bg-emerald-500/20 text-emerald-500 dark:text-emerald-400'
            : isFailed
            ? 'bg-rose-500/20 text-rose-500 dark:text-rose-400'
            : 'bg-indigo-500/20 text-indigo-500 dark:text-indigo-400'
        }`}
      >
        {isSuccess ? (
          <CheckCircle2 className="h-5 w-5" />
        ) : isFailed ? (
          <AlertTriangle className="h-5 w-5" />
        ) : (
          <Info className="h-5 w-5" />
        )}
      </div>

      <div className="flex-1 min-w-[180px]">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {alert.type || 'Notice'}
        </h2>
        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
          {alert.msg}
        </p>
      </div>

      {onClose && (
        <button
          onClick={onClose}
          className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </aside>
  );
}

export default Alert;