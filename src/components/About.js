import React from "react";

function About(props) {
  const isDark = props.mode === 'dark';
  const cards = [
    {
      title: 'Analyze your text',
      desc: 'Get word count, character count, and an instant reading-time estimate while you type.',
    },
    {
      title: 'Fast transformations',
      desc: 'Convert case, normalize spacing, and copy results in a clean, focused workflow.',
    },
    {
      title: 'Works everywhere',
      desc: 'Built with React and responsive layout principles so it feels good on desktop and mobile.',
    },
  ];

  return (
    <section className="space-y-6">
      <div
        className={`rounded-2xl border p-6 shadow-sm sm:p-8 ${
          isDark ? 'border-slate-700 bg-slate-800/70' : 'border-slate-200 bg-white'
        }`}
      >
        <h1 className="text-3xl font-bold">About TextUtils</h1>
        <p className={`mt-3 max-w-3xl text-sm sm:text-base ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          TextUtils helps you clean and transform text quickly with a minimal interface. It is designed for
          students, content creators, and developers who need quick text operations without distractions.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((item) => (
          <article
            key={item.title}
            className={`rounded-xl border p-5 shadow-sm ${
              isDark ? 'border-slate-700 bg-slate-800/70' : 'border-slate-200 bg-white'
            }`}
          >
            <h2 className="text-lg font-semibold">{item.title}</h2>
            <p className={`mt-2 text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>{item.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default About;
