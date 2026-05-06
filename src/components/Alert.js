import React from 'react'

function Alert(props) {
  const isDark = props.mode === 'dark';
  const typeClass =
    props.alert?.type === 'Success'
      ? isDark
        ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
        : 'border-emerald-200 bg-emerald-50 text-emerald-800'
      : isDark
      ? 'border-amber-400/40 bg-amber-500/10 text-amber-300'
      : 'border-amber-200 bg-amber-50 text-amber-800';

  return (
    <div className="mx-auto h-16 w-full max-w-6xl px-4 pt-3 sm:px-6 lg:px-8">
      {props.alert && (
        <div className={`rounded-lg border px-4 py-2 text-sm font-medium shadow-sm ${typeClass}`} role="alert">
          <strong>{props.alert.type}</strong>: {props.alert.msg}
        </div>
      )}
    </div>
  )
}

export default Alert