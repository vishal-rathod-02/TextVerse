import React from 'react'

function Contact(props) {
  const isDark = props.mode === 'dark';

  return (
    <section className="mx-auto max-w-3xl">
      <div
        className={`rounded-2xl border p-6 shadow-sm sm:p-8 ${
          isDark ? 'border-slate-700 bg-slate-800/70' : 'border-slate-200 bg-white'
        }`}
      >
        <h2 className="text-center text-2xl font-bold">Get in touch</h2>
        <p className={`mt-2 text-center text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          Have feedback or collaboration ideas? Send a message and I will get back to you.
        </p>

        <form className="mt-6 space-y-4">
          <input
            type="text"
            className={`w-full rounded-lg border px-4 py-2.5 outline-none transition focus:ring-2 ${
              isDark
                ? 'border-slate-600 bg-slate-900 text-slate-100 placeholder:text-slate-400 focus:ring-sky-500'
                : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-500 focus:ring-sky-400'
            }`}
            placeholder="Your name"
            required
          />
          <input
            type="email"
            className={`w-full rounded-lg border px-4 py-2.5 outline-none transition focus:ring-2 ${
              isDark
                ? 'border-slate-600 bg-slate-900 text-slate-100 placeholder:text-slate-400 focus:ring-sky-500'
                : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-500 focus:ring-sky-400'
            }`}
            placeholder="Your email"
            required
          />
          <input
            type="text"
            className={`w-full rounded-lg border px-4 py-2.5 outline-none transition focus:ring-2 ${
              isDark
                ? 'border-slate-600 bg-slate-900 text-slate-100 placeholder:text-slate-400 focus:ring-sky-500'
                : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-500 focus:ring-sky-400'
            }`}
            placeholder="Subject"
            required
          />
          <textarea
            rows="5"
            className={`w-full rounded-lg border px-4 py-2.5 outline-none transition focus:ring-2 ${
              isDark
                ? 'border-slate-600 bg-slate-900 text-slate-100 placeholder:text-slate-400 focus:ring-sky-500'
                : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-500 focus:ring-sky-400'
            }`}
            placeholder="Your message"
            required
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact