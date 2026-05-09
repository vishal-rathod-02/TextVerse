import React, { useState, useEffect } from "react";

export default function Textform(props) {
  const [text, setText] = useState("");
  const [history, setHistory] = useState([""]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const isDark = props.mode === 'dark';

  // Load from local storage
  useEffect(() => {
    const savedText = localStorage.getItem('textVerseDraft');
    if (savedText) {
      setText(savedText);
      setHistory([savedText]);
      setHistoryIndex(0);
    }
  }, []);

  // Update text and handle history
  const updateText = (newText, actionMsg) => {
    setText(newText);
    localStorage.setItem('textVerseDraft', newText);
    
    // Manage history stack
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newText);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
    
    if (actionMsg) {
      props.showalert(actionMsg, 'Success');
    }
  };

  const handleOnChange = (e) => {
    setText(e.target.value);
    localStorage.setItem('textVerseDraft', e.target.value);
  };

  const handleBlur = () => {
    // Save to history when user clicks outside the textarea after typing
    if (text !== history[historyIndex]) {
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(text);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    }
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      const prevText = history[historyIndex - 1];
      setText(prevText);
      setHistoryIndex(historyIndex - 1);
      localStorage.setItem('textVerseDraft', prevText);
      props.showalert('Undo successful', 'Success');
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const nextText = history[historyIndex + 1];
      setText(nextText);
      setHistoryIndex(historyIndex + 1);
      localStorage.setItem('textVerseDraft', nextText);
      props.showalert('Redo successful', 'Success');
    }
  };

  const handleUpClick = () => {
    updateText(text.toUpperCase(), 'Text converted to uppercase');
  };

  const handleLowerClick = () => {
    updateText(text.toLowerCase(), 'Text converted to lowercase');
  };

  const handleTitleCase = () => {
    const newText = text.toLowerCase().split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    updateText(newText, 'Text converted to Title Case');
  };

  const handleSentenceCase = () => {
    const newText = text.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, c => c.toUpperCase());
    updateText(newText, 'Text converted to Sentence Case');
  };

  const handleExtraSpace = () => {
    const normalized = text.replace(/\s+/g, " ").trim();
    if (normalized !== text.trim()) {
      updateText(normalized, 'Extra Space Removed');
    } else {
      props.showalert('No extra spaces found', 'Failed');
    }
  };

  const handleExtractEmails = () => {
    const emails = text.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/gi);
    if (emails) {
      updateText(emails.join("\n"), 'Extracted Emails');
    } else {
      props.showalert('No emails found', 'Failed');
    }
  };

  const handleSpeak = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      props.showalert('Speech stopped', 'Success');
    } else {
      let msg = new SpeechSynthesisUtterance();
      msg.text = text;
      window.speechSynthesis.speak(msg);
      setIsSpeaking(true);
      props.showalert('Speaking...', 'Success');

      msg.onend = () => {
        setIsSpeaking(false);
      };
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    props.showalert("Copied to clipboard", "Success");
  };

  const handleClearClick = () => {
    updateText("", 'Text cleared');
  };

  const wordsArray = text.split(/\s+/).filter((element) => element.length !== 0);
  const readingTime = wordsArray.length * 0.008;
  const isEmpty = text.replace(/\s+/g, '').length === 0;

  // Calculate top 3 frequent words
  const getTopWords = () => {
    if (isEmpty) return [];
    const wordCounts = {};
    wordsArray.forEach(word => {
      const cleanWord = word.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (cleanWord) {
        wordCounts[cleanWord] = (wordCounts[cleanWord] || 0) + 1;
      }
    });
    return Object.entries(wordCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
  };
  const topWords = getTopWords();

  return (
    <>
      <section className="space-y-6">
        <div
          className={`rounded-2xl border p-5 shadow-sm sm:p-7 ${
            isDark ? 'border-slate-700 bg-slate-800/70' : 'border-slate-200 bg-white'
          }`}
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-2xl font-semibold">{props.heading}</h1>
              <p className={`mt-2 text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                Paste or type text below, then run quick transformations. Auto-saved to local storage.
              </p>
            </div>
            <div className="flex gap-2">
               <button
                onClick={handleUndo}
                disabled={historyIndex === 0}
                className="p-2 rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 disabled:opacity-50 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
                title="Undo"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <button
                onClick={handleRedo}
                disabled={historyIndex === history.length - 1}
                className="p-2 rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 disabled:opacity-50 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600"
                title="Redo"
              >
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>

          <textarea
            id="mybox"
            value={text}
            onChange={handleOnChange}
            onBlur={handleBlur}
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
              className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handleTitleCase}
              disabled={isEmpty}
            >
              Title Case
            </button>
            <button
              className="rounded-lg bg-fuchsia-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-fuchsia-700 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handleSentenceCase}
              disabled={isEmpty}
            >
              Sentence Case
            </button>
            <button
              className="rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-600 dark:hover:bg-slate-500"
              onClick={handleExtraSpace}
              disabled={isEmpty}
            >
              Remove Extra Spaces
            </button>
            <button
              className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handleExtractEmails}
              disabled={isEmpty}
            >
              Extract Emails
            </button>
            <button
              className="rounded-lg bg-teal-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-50 flex items-center gap-2"
              onClick={handleSpeak}
              disabled={isEmpty}
            >
              {isSpeaking ? 'Stop Speaking' : 'Read Aloud'}
            </button>
            <button
              className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handleCopy}
              disabled={isEmpty}
            >
              Copy Text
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
          className={`grid gap-4 rounded-2xl border p-5 shadow-sm sm:grid-cols-4 ${
            isDark ? 'border-slate-700 bg-slate-800/70' : 'border-slate-200 bg-white'
          }`}
        >
          <div>
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Words</p>
            <p className="text-2xl font-bold">{wordsArray.length}</p>
          </div>
          <div>
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Characters</p>
            <p className="text-2xl font-bold">{text.length}</p>
          </div>
          <div>
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Read time</p>
            <p className="text-2xl font-bold">{readingTime.toFixed(2)} min</p>
          </div>
          <div>
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Top Words</p>
            <p className="text-sm font-semibold mt-1">
              {topWords.length > 0 
                ? topWords.map(([word, count]) => `${word} (${count})`).join(', ') 
                : '-'}
            </p>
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
