import React from "react";

function About(props) {
  const isDark = props.mode === 'dark';
  const cards = [
    {
      title: 'Analyze your text',
      desc: 'Get word count, character count, instant reading-time estimate, and top word frequencies while you type.',
    },
    {
      title: 'Fast transformations',
      desc: 'Convert case, normalize spacing, extract emails, and copy results in a clean, focused workflow.',
    },
    {
      title: 'Smart Features',
      desc: 'Auto-saves to local storage, features an undo/redo history stack, and includes text-to-speech reading capabilities.',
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
        <h1 className="text-3xl font-bold">About TextVerse</h1>
        <p className={`mt-3 max-w-3xl text-sm sm:text-base ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          TextVerse helps you clean, transform, and analyze text quickly with a minimal interface. It is designed for
          students, content creators, and developers who need powerful text operations without distractions.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
