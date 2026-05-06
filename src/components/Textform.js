import React, { useState } from "react";

export default function Textform(props) {
  const [text, setText] = useState("");
  const isDark = props.mode === 'dark';

  const handleUpClick = () => {
    setText(text.toUpperCase());
    props.showalert('Text converted to uppercase', 'Success');
  };

  const handleOnChange = (e) => {
    setText(e.target.value);
  };

  const handleClearClick = () => {
    setText("");
    props.showalert('Text cleared', 'Success');
  };

  const handleExtraSpace = () => {
    const normalized = text.replace(/\s+/g, " ").trim();
    if (normalized !== text.trim()) {
      setText(normalized);
      props.showalert('Extra Space Removed', 'Success');
    } else {
      props.showalert('No extra spaces found', 'Failed');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    props.showalert("Copied to clipboard", "Success");
  };

  const handleLowerClick = () => {
    setText(text.toLowerCase());
    props.showalert('Text converted to lowercase', 'Success');
  };

  const words = text.split(/\s+/).filter((element) => element.length !== 0);
  const readingTime = words.length * 0.008;
  const isEmpty = text.replace(/\s+/g, '').length === 0;
  
  return (
    <>
      <section className="space-y-6">
        <div
          className={`rounded-2xl border p-5 shadow-sm sm:p-7 ${
            isDark ? 'border-slate-700 bg-slate-800/70' : 'border-slate-200 bg-white'
          }`}
        >
          <h1 className="text-2xl font-semibold">{props.heading}</h1>
          <p className={`mt-2 text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            Paste or type text below, then run quick transformations in one click.
          </p>

          <textarea
            id="mybox"
            value={text}
            onChange={handleOnChange}
            className={`mt-5 w-full rounded-xl border p-4 text-base outline-none transition focus:ring-2 ${
              isDark
                ? 'border-slate-600 bg-slate-900 text-slate-100 placeholder:text-slate-400 focus:ring-sky-500'
                : 'border-slate-300 bg-white text-slate-900 placeholder:text-slate-500 focus:ring-sky-400'
            }`}
            rows="8"
            placeholder="Enter or paste your text here..."
          />

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handleUpClick}
              disabled={isEmpty}
            >
              Uppercase
            </button>
            <button
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handleLowerClick}
              disabled={isEmpty}
            >
              Lowercase
            </button>
            <button
              className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handleExtraSpace}
              disabled={isEmpty}
            >
              Remove extra spaces
            </button>
            <button
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handleCopy}
              disabled={isEmpty}
            >
              Copy text
            </button>
            <button
              className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handleClearClick}
              disabled={isEmpty}
            >
              Clear
            </button>
          </div>
        </div>

        <div
          className={`grid gap-4 rounded-2xl border p-5 shadow-sm sm:grid-cols-3 ${
            isDark ? 'border-slate-700 bg-slate-800/70' : 'border-slate-200 bg-white'
          }`}
        >
          <div>
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Words</p>
            <p className="text-2xl font-bold">{words.length}</p>
          </div>
          <div>
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Characters</p>
            <p className="text-2xl font-bold">{text.length}</p>
          </div>
          <div>
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Read time</p>
            <p className="text-2xl font-bold">{readingTime.toFixed(2)} min</p>
          </div>
        </div>

        <div
          className={`rounded-2xl border p-5 shadow-sm ${
            isDark ? 'border-slate-700 bg-slate-800/70' : 'border-slate-200 bg-white'
          }`}
        >
          <h3 className="text-lg font-semibold">Preview</h3>
          <p className={`mt-3 whitespace-pre-wrap ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
            {isEmpty ? 'Nothing to preview yet. Start typing to see live output.' : text}
          </p>
        </div>
      </section>
    </>
  );
}
