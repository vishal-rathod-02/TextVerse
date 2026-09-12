import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Sparkles,
  RotateCcw,
  RotateCw,
  Copy,
  Check,
  Trash2,
  Volume2,
  VolumeX,
  Download,
  Upload,
  Search,
  Replace,
  Columns,
  Eye,
  Edit3,
  AlignLeft,
  FileText,
  FileCode,
  Hash,
  Clock,
  Mic,
  FileSpreadsheet,
} from 'lucide-react';

export default function Textform({ heading, showalert }) {

  // Text and history state
  const [text, setText] = useState('');
  const [history, setHistory] = useState(['']);
  const [historyIndex, setHistoryIndex] = useState(0);

  // UI view state
  const [viewMode, setViewMode] = useState('split'); // 'edit', 'preview', 'split'
  const [activeCategory, setActiveCategory] = useState('all'); // 'all', 'case', 'clean', 'extract', 'code'
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Search & Replace state
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [replaceQuery, setReplaceQuery] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);

  // File Upload Ref
  const fileInputRef = useRef(null);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const savedText = localStorage.getItem('textVerseDraft');
      if (savedText !== null && savedText !== undefined) {
        setText(savedText);
        setHistory([savedText]);
        setHistoryIndex(0);
      }
    } catch (e) {
      console.error('Failed to read localStorage:', e);
    }
  }, []);

  // Update text & push to undo/redo history
  const updateText = (newText, actionMsg) => {
    setText(newText);
    try {
      localStorage.setItem('textVerseDraft', newText);
    } catch (e) {
      console.error('Failed to save to localStorage:', e);
    }

    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newText);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);

    if (actionMsg) {
      showalert(actionMsg, 'Success');
    }
  };

  const handleOnChange = (e) => {
    const val = e.target.value;
    setText(val);
    try {
      localStorage.setItem('textVerseDraft', val);
    } catch (err) {}
  };

  const handleBlur = () => {
    if (text !== history[historyIndex]) {
      const newHistory = history.slice(0, historyIndex + 1);
      newHistory.push(text);
      setHistory(newHistory);
      setHistoryIndex(newHistory.length - 1);
    }
  };

  // Undo / Redo
  const handleUndo = () => {
    if (historyIndex > 0) {
      const prevText = history[historyIndex - 1];
      setText(prevText);
      setHistoryIndex(historyIndex - 1);
      try {
        localStorage.setItem('textVerseDraft', prevText);
      } catch (e) {}
      showalert('Undo successful', 'Success');
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const nextText = history[historyIndex + 1];
      setText(nextText);
      setHistoryIndex(historyIndex + 1);
      try {
        localStorage.setItem('textVerseDraft', nextText);
      } catch (e) {}
      showalert('Redo successful', 'Success');
    }
  };

  // Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl+Z: Undo
      if (e.ctrlKey && !e.shiftKey && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        handleUndo();
      }
      // Ctrl+Y or Ctrl+Shift+Z: Redo
      else if (
        (e.ctrlKey && e.key.toLowerCase() === 'y') ||
        (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'z')
      ) {
        e.preventDefault();
        handleRedo();
      }
      // Ctrl+Shift+U: Uppercase
      else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'u') {
        e.preventDefault();
        if (text) updateText(text.toUpperCase(), 'Converted to UPPERCASE');
      }
      // Ctrl+Shift+L: Lowercase
      else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        if (text) updateText(text.toLowerCase(), 'Converted to lowercase');
      }
      // Ctrl+Shift+F: Search & Replace toggle
      else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setShowSearch((prev) => !prev);
      }
      // Ctrl+Shift+C: Copy
      else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        if (text) handleCopy();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, history, historyIndex]);

  // Clean / Case Operations
  const handleUppercase = () => updateText(text.toUpperCase(), 'Converted to UPPERCASE');
  const handleLowercase = () => updateText(text.toLowerCase(), 'Converted to lowercase');

  const handleTitleCase = () => {
    const newText = text
      .toLowerCase()
      .split(' ')
      .map((w) => (w.length > 0 ? w.charAt(0).toUpperCase() + w.slice(1) : ''))
      .join(' ');
    updateText(newText, 'Converted to Title Case');
  };

  const handleSentenceCase = () => {
    const newText = text
      .toLowerCase()
      .replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
    updateText(newText, 'Converted to Sentence Case');
  };

  const handleCamelCase = () => {
    const words = text.replace(/[^a-zA-Z0-9\s]/g, ' ').trim().split(/\s+/);
    if (!words.length || !words[0]) return;
    const camel = words
      .map((w, idx) =>
        idx === 0
          ? w.toLowerCase()
          : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
      )
      .join('');
    updateText(camel, 'Converted to camelCase');
  };

  const handleSnakeCase = () => {
    const snake = text
      .trim()
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .split(/\s+/)
      .map((w) => w.toLowerCase())
      .join('_');
    updateText(snake, 'Converted to snake_case');
  };

  const handleKebabCase = () => {
    const kebab = text
      .trim()
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .split(/\s+/)
      .map((w) => w.toLowerCase())
      .join('-');
    updateText(kebab, 'Converted to kebab-case');
  };

  const handlePascalCase = () => {
    const pascal = text
      .replace(/[^a-zA-Z0-9\s]/g, ' ')
      .trim()
      .split(/\s+/)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join('');
    updateText(pascal, 'Converted to PascalCase');
  };

  const handleAlternatingCase = () => {
    let result = '';
    let upper = false;
    for (let char of text) {
      if (/[a-zA-Z]/.test(char)) {
        result += upper ? char.toUpperCase() : char.toLowerCase();
        upper = !upper;
      } else {
        result += char;
      }
    }
    updateText(result, 'Converted to aLtErNaTiNg cAsE');
  };

  // Cleaning & Formatting
  const handleRemoveExtraSpaces = () => {
    const cleaned = text.replace(/[ \t]+/g, ' ').replace(/\n\s+\n/g, '\n\n').trim();
    if (cleaned !== text) {
      updateText(cleaned, 'Extra spaces & tabs normalized');
    } else {
      showalert('No extra whitespace found', 'Failed');
    }
  };

  const handleRemoveEmptyLines = () => {
    const cleaned = text
      .split('\n')
      .filter((line) => line.trim() !== '')
      .join('\n');
    updateText(cleaned, 'Empty lines removed');
  };

  const handleRemoveLineBreaks = () => {
    const cleaned = text.replace(/\r?\n|\r/g, ' ').replace(/\s+/g, ' ').trim();
    updateText(cleaned, 'Line breaks collapsed into single paragraph');
  };

  const handleRemoveDuplicates = () => {
    const lines = text.split('\n');
    const uniqueLines = Array.from(new Set(lines));
    const removedCount = lines.length - uniqueLines.length;
    if (removedCount > 0) {
      updateText(uniqueLines.join('\n'), `Removed ${removedCount} duplicate line(s)`);
    } else {
      showalert('No duplicate lines found', 'Failed');
    }
  };

  const handleStripHtml = () => {
    const cleaned = text.replace(/<\/?[^>]+(>|$)/g, '');
    updateText(cleaned, 'HTML tags stripped');
  };

  const handleSortLinesAZ = () => {
    const sorted = text
      .split('\n')
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
      .join('\n');
    updateText(sorted, 'Lines sorted (A → Z)');
  };

  const handleSortLinesZA = () => {
    const sorted = text
      .split('\n')
      .sort((a, b) => b.localeCompare(a, undefined, { numeric: true, sensitivity: 'base' }))
      .join('\n');
    updateText(sorted, 'Lines sorted (Z → A)');
  };

  const handleAddLineNumbers = () => {
    const lines = text.split('\n');
    const nonEmptyLines = lines.filter((l) => l.trim().length > 0);
    if (!nonEmptyLines.length) return;

    // Check if non-empty lines are already numbered
    const allNumbered = nonEmptyLines.every((l) => /^\s*\d+[.)]\s+/.test(l));

    if (allNumbered) {
      // Toggle off / remove numbering
      const unnumbered = lines
        .map((line) => line.replace(/^\s*(\d+[.)]\s*|[-*•]\s*)+/, ''))
        .join('\n');
      updateText(unnumbered, 'Line numbers removed');
    } else {
      let counter = 1;
      const numbered = lines
        .map((line) => {
          if (line.trim().length === 0) return ''; // preserve empty line without adding number
          // Remove any existing numbering or bullet prefixes to prevent stacking (e.g. 1. 1. 1.)
          const cleanLine = line.replace(/^\s*(\d+[.)]\s*|[-*•]\s*)+/, '');
          return `${counter++}. ${cleanLine}`;
        })
        .join('\n');
      updateText(numbered, 'Line numbers added (empty lines skipped)');
    }
  };

  const handleAddBulletPoints = () => {
    const lines = text.split('\n');
    const nonEmptyLines = lines.filter((l) => l.trim().length > 0);
    if (!nonEmptyLines.length) return;

    const allBulleted = nonEmptyLines.every((l) => /^\s*•\s+/.test(l));

    if (allBulleted) {
      const unbulleted = lines
        .map((line) => line.replace(/^\s*(\d+[.)]\s*|[-*•]\s*)+/, ''))
        .join('\n');
      updateText(unbulleted, 'Bullet points removed');
    } else {
      const bulleted = lines
        .map((line) => {
          if (line.trim().length === 0) return '';
          const cleanLine = line.replace(/^\s*(\d+[.)]\s*|[-*•]\s*)+/, '');
          return `• ${cleanLine}`;
        })
        .join('\n');
      updateText(bulleted, 'Bullet points added');
    }
  };

  const handleRemoveNumbering = () => {
    const lines = text.split('\n');
    const cleaned = lines
      .map((line) => line.replace(/^\s*(\d+[.)]\s*|[-*•]\s*)+/, ''))
      .join('\n');
    if (cleaned !== text) {
      updateText(cleaned, 'Removed all line numbers and bullets');
    } else {
      showalert('No line numbers or bullets found', 'Failed');
    }
  };

  // Extract & Encode Utilities
  const handleExtractEmails = () => {
    const emails = text.match(/([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9_-]+)/gi);
    if (emails && emails.length > 0) {
      const uniqueEmails = Array.from(new Set(emails));
      updateText(uniqueEmails.join('\n'), `Extracted ${uniqueEmails.length} unique email(s)`);
    } else {
      showalert('No emails detected', 'Failed');
    }
  };

  const handleExtractUrls = () => {
    const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi;
    const urls = text.match(urlRegex);
    if (urls && urls.length > 0) {
      const uniqueUrls = Array.from(new Set(urls));
      updateText(uniqueUrls.join('\n'), `Extracted ${uniqueUrls.length} unique URL(s)`);
    } else {
      showalert('No URLs detected', 'Failed');
    }
  };

  const handleExtractNumbers = () => {
    const numbers = text.match(/\b\d+(\.\d+)?\b/g);
    if (numbers && numbers.length > 0) {
      updateText(numbers.join(', '), `Extracted ${numbers.length} number(s)`);
    } else {
      showalert('No numbers detected', 'Failed');
    }
  };

  const handleSlugify = () => {
    const slug = text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    updateText(slug, 'Converted to clean URL slug');
  };

  const handleBase64Encode = () => {
    try {
      const encoded = btoa(unescape(encodeURIComponent(text)));
      updateText(encoded, 'Encoded to Base64');
    } catch (e) {
      showalert('Base64 encoding failed', 'Failed');
    }
  };

  const handleBase64Decode = () => {
    try {
      const decoded = decodeURIComponent(escape(atob(text.trim())));
      updateText(decoded, 'Decoded from Base64');
    } catch (e) {
      showalert('Invalid Base64 string', 'Failed');
    }
  };

  const handleJsonFormat = () => {
    try {
      const parsed = JSON.parse(text);
      updateText(JSON.stringify(parsed, null, 2), 'JSON formatted & prettified');
    } catch (e) {
      showalert('Invalid JSON structure', 'Failed');
    }
  };

  const handleJsonMinify = () => {
    try {
      const parsed = JSON.parse(text);
      updateText(JSON.stringify(parsed), 'JSON minified');
    } catch (e) {
      showalert('Invalid JSON structure', 'Failed');
    }
  };

  // Preset Loaders
  const handleLoadSample = () => {
    const sample = `# Welcome to TextVerse v2.0 Pro! 🚀

TextVerse is your all-in-one text manipulation studio. Try testing the formatting, analytics, and regex tools right now!

### Key Capabilities:
- **Case Transformers**: Convert to camelCase, UPPERCASE, Title Case, or kebab-case.
- **Smart Extractors**: Collect emails like *support@textverse.app* or *contact@developer.io*.
- **Quick Links**: Visit https://github.com or https://textverse.dev.
- **Live Markdown**: Real-time side-by-side rendering with tables & code snippets.

\`\`\`javascript
const greeting = "Hello, TextVerse!";
console.log(greeting);
\`\`\`

> "Simplicity is the soul of efficiency." — Austin Freeman`;
    updateText(sample, 'Loaded sample markdown text');
  };

  const handleLoadLorem = () => {
    const lorem = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`;
    updateText(lorem, 'Loaded Lorem Ipsum placeholder');
  };

  // Clipboard & File Operations
  const handleCopy = () => {
    if (!text) {
      showalert('No text to copy', 'Failed');
      return;
    }
    navigator.clipboard.writeText(text);
    setCopied(true);
    showalert('Copied to clipboard!', 'Success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    if (text.length > 0) {
      updateText('', 'Text cleared');
    }
  };

  const handleDownload = (ext = 'txt') => {
    if (!text) {
      showalert('Nothing to download', 'Failed');
      return;
    }
    const element = document.createElement('a');
    const file = new Blob([text], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `TextVerse-Export-${Date.now()}.${ext}`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    showalert(`Downloaded as .${ext}`, 'Success');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target.result;
      updateText(content, `Imported "${file.name}"`);
    };
    reader.readAsText(file);
    // Reset file input
    e.target.value = '';
  };

  // Text-to-Speech
  const handleSpeak = () => {
    if (!('speechSynthesis' in window)) {
      showalert('Speech synthesis not supported in this browser', 'Failed');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      showalert('Speech playback stopped', 'Success');
    } else {
      if (!text.trim()) {
        showalert('No text to read aloud', 'Failed');
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
      setIsSpeaking(true);
      showalert('Reading aloud...', 'Success');
    }
  };

  // Search & Replace logic
  const searchMatches = useMemo(() => {
    if (!searchQuery || !text) return 0;
    try {
      const flags = caseSensitive ? 'g' : 'gi';
      const escaped = searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const matches = text.match(new RegExp(escaped, flags));
      return matches ? matches.length : 0;
    } catch (e) {
      return 0;
    }
  }, [text, searchQuery, caseSensitive]);

  const handleReplaceAll = () => {
    if (!searchQuery) return;
    try {
      const flags = caseSensitive ? 'g' : 'gi';
      const escaped = searchQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, flags);
      const replaced = text.replace(regex, replaceQuery);
      if (replaced !== text) {
        updateText(replaced, `Replaced ${searchMatches} occurrence(s)`);
      } else {
        showalert('No matching text found to replace', 'Failed');
      }
    } catch (e) {
      showalert('Search pattern error', 'Failed');
    }
  };

  // Analytics Calculations
  const wordsArray = useMemo(() => {
    return text.trim().split(/\s+/).filter((el) => el.length > 0);
  }, [text]);

  const charCount = text.length;
  const charNoSpacesCount = text.replace(/\s+/g, '').length;
  const sentenceCount = useMemo(() => {
    if (!text.trim()) return 0;
    const sentences = text.match(/[^.!?]+[.!?]+(\s|$)/g);
    return sentences ? sentences.length : 1;
  }, [text]);
  const paragraphCount = useMemo(() => {
    if (!text.trim()) return 0;
    return text.split(/\n+/).filter((p) => p.trim().length > 0).length;
  }, [text]);

  const readingTimeMin = (wordsArray.length / 200).toFixed(1);
  const speakingTimeMin = (wordsArray.length / 130).toFixed(1);

  // Top Keywords density
  const topKeywords = useMemo(() => {
    if (!wordsArray.length) return [];
    const map = {};
    wordsArray.forEach((w) => {
      const clean = w.toLowerCase().replace(/[^a-z0-9]/g, '');
      if (clean.length > 1 && clean.length <= 30) {
        map[clean] = (map[clean] || 0) + 1;
      }
    });
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([word, count]) => ({
        word: word.length > 20 ? `${word.slice(0, 18)}…` : word,
        fullWord: word,
        count,
        percent: ((count / wordsArray.length) * 100).toFixed(0),
      }));
  }, [wordsArray]);

  // Social & SEO limits
  const twitterLimit = 280;
  const seoTitleLimit = 60;
  const seoDescLimit = 160;

  // Simple Markdown live preview renderer (safe & client-side)
  const renderMarkdownPreview = (mdText) => {
    if (!mdText || !mdText.trim()) {
      return (
        <div className="flex flex-col items-center justify-center py-16 text-slate-400 dark:text-slate-500">
          <FileText className="h-12 w-12 stroke-[1.5] mb-3 opacity-60" />
          <p className="text-sm font-medium">Nothing to preview yet</p>
          <p className="text-xs mt-1">Start typing or click "Load Sample" to see real-time formatting</p>
        </div>
      );
    }

    // Split lines and parse basic Markdown tags
    const lines = mdText.split('\n');
    return (
      <div className="markdown-preview text-slate-800 dark:text-slate-200 text-sm leading-relaxed space-y-2">
        {lines.map((line, idx) => {
          // Headings
          if (line.startsWith('### ')) {
            return <h3 key={idx}>{line.slice(4)}</h3>;
          }
          if (line.startsWith('## ')) {
            return <h2 key={idx}>{line.slice(3)}</h2>;
          }
          if (line.startsWith('# ')) {
            return <h1 key={idx}>{line.slice(2)}</h1>;
          }
          // Blockquotes
          if (line.startsWith('> ')) {
            return <blockquote key={idx}>{line.slice(2)}</blockquote>;
          }
          // Unordered Lists
          if (line.startsWith('- ') || line.startsWith('* ')) {
            return (
              <li key={idx} className="ml-4 list-disc">
                {formatInlineMarkdown(line.slice(2))}
              </li>
            );
          }
          // Code Block boundary
          if (line.startsWith('```')) {
            return (
              <div key={idx} className="font-mono text-xs text-indigo-400 py-1 opacity-70">
                {line}
              </div>
            );
          }
          // Empty line
          if (!line.trim()) {
            return <div key={idx} className="h-2" />;
          }
          // Regular paragraph
          return <p key={idx}>{formatInlineMarkdown(line)}</p>;
        })}
      </div>
    );
  };

  // Helper for inline markdown: bold, italic, inline code, links
  const formatInlineMarkdown = (content) => {
    // Regex for bold **text**, code `text`, and links [title](url)
    const parts = [];
    let lastIndex = 0;
    const regex = /(\*\*(.*?)\*\*|`(.*?)`|\[(.*?)\]\((.*?)\))/g;
    let match;

    while ((match = regex.exec(content)) !== null) {
      if (match.index > lastIndex) {
        parts.push(content.substring(lastIndex, match.index));
      }
      if (match[2]) {
        // Bold
        parts.push(<strong key={match.index} className="font-bold text-indigo-600 dark:text-indigo-400">{match[2]}</strong>);
      } else if (match[3]) {
        // Inline code
        parts.push(<code key={match.index}>{match[3]}</code>);
      } else if (match[4] && match[5]) {
        // Link
        parts.push(
          <a
            key={match.index}
            href={match[5]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-600 dark:text-cyan-400 underline hover:text-cyan-500"
          >
            {match[4]}
          </a>
        );
      }
      lastIndex = regex.lastIndex;
    }
    if (lastIndex < content.length) {
      parts.push(content.substring(lastIndex));
    }
    return parts.length > 0 ? parts : content;
  };

  const isTextEmpty = text.replace(/\s+/g, '').length === 0;

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Hidden File Input for import */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept=".txt,.md,.json,.csv,.js,.html"
        className="hidden"
      />

      {/* Main Workspace Card */}
      <section className="glass-panel p-5 sm:p-7 border-slate-200/90 dark:border-slate-800/90 relative overflow-hidden">
        {/* Glow orb decoration */}
        <div className="absolute top-0 right-1/4 -mt-16 h-36 w-36 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

        {/* Top Header & Fast Controls */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between pb-5 border-b border-slate-200/80 dark:border-slate-800/80">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                {heading || 'Transform Your Text'}
              </h1>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Transform, clean, encode, and analyze text in real-time with instant client-side execution.
            </p>
          </div>

          {/* Action Hub (Undo/Redo, Presets, File IO, View Toggle) */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {/* Undo / Redo */}
            <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-800/90 p-0.5 sm:p-1 border border-slate-200 dark:border-slate-700/80 shrink-0">
              <button
                onClick={handleUndo}
                disabled={historyIndex === 0}
                className="p-1.5 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                title="Undo (Ctrl+Z)"
              >
                <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
              <button
                onClick={handleRedo}
                disabled={historyIndex >= history.length - 1}
                className="p-1.5 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-700 disabled:opacity-30 disabled:pointer-events-none transition-colors"
                title="Redo (Ctrl+Y)"
              >
                <RotateCw className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </button>
            </div>

            {/* Quick Presets */}
            <button
              onClick={handleLoadSample}
              className="btn-action btn-glass-subtle !px-2.5 !py-1.5 text-xs"
              title="Load Markdown & Text Demo"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
              <span>Sample</span>
            </button>
            <button
              onClick={handleLoadLorem}
              className="btn-action btn-glass-subtle !px-2.5 !py-1.5 text-xs"
              title="Load standard placeholder text"
            >
              <FileText className="h-3.5 w-3.5 text-cyan-500" />
              <span>Lorem</span>
            </button>

            {/* Find & Replace Toggle */}
            <button
              onClick={() => setShowSearch(!showSearch)}
              className={`btn-action !px-2.5 !py-1.5 text-xs ${
                showSearch
                  ? 'bg-indigo-500 text-white border-transparent shadow-md shadow-indigo-500/20'
                  : 'btn-glass-subtle'
              }`}
              title="Find & Replace (Ctrl+Shift+F)"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Find & Replace</span>
            </button>

            {/* File Upload / Export */}
            <button
              onClick={() => fileInputRef.current?.click()}
              className="btn-action btn-glass-subtle !px-2.5 !py-1.5 text-xs"
              title="Upload .txt, .md, or .json file"
            >
              <Upload className="h-3.5 w-3.5 text-slate-600 dark:text-slate-300" />
              <span className="hidden sm:inline">Import</span>
            </button>

            {/* View Mode Switcher */}
            <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-800/90 p-0.5 sm:p-1 border border-slate-200 dark:border-slate-700/80 shrink-0">
              <button
                onClick={() => setViewMode('edit')}
                className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
                  viewMode === 'edit'
                    ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-cyan-400 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Editor only"
              >
                <Edit3 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Editor</span>
              </button>
              <button
                onClick={() => setViewMode('preview')}
                className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors ${
                  viewMode === 'preview'
                    ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-cyan-400 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Live Markdown Preview only"
              >
                <Eye className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Preview</span>
              </button>
              <button
                onClick={() => setViewMode('split')}
                className={`hidden lg:flex p-1.5 rounded-lg text-xs font-semibold items-center gap-1 transition-colors ${
                  viewMode === 'split'
                    ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-cyan-400 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Split Side-by-Side View"
              >
                <Columns className="h-3.5 w-3.5" />
                <span>Split</span>
              </button>
            </div>
          </div>
        </div>

        {/* Find & Replace Drawer */}
        {showSearch && (
          <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 animate-slide-up">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Find in text..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-20 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
                {searchQuery && (
                  <span className="absolute right-3 top-2.5 text-xs font-medium text-slate-400">
                    {searchMatches} {searchMatches === 1 ? 'match' : 'matches'}
                  </span>
                )}
              </div>

              <div className="relative flex-1 w-full">
                <Replace className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Replace with..."
                  value={replaceQuery}
                  onChange={(e) => setReplaceQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <button
                  onClick={() => setCaseSensitive(!caseSensitive)}
                  className={`px-2.5 py-2 text-xs font-semibold rounded-xl border transition-colors ${
                    caseSensitive
                      ? 'bg-indigo-500 text-white border-transparent'
                      : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300'
                  }`}
                  title="Toggle Case Sensitivity"
                >
                  Aa
                </button>
                <button
                  onClick={handleReplaceAll}
                  disabled={!searchQuery || searchMatches === 0}
                  className="px-3 py-2 text-xs font-semibold rounded-xl btn-gradient-primary disabled:opacity-40"
                >
                  Replace All
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Dual / Split Workspace Container */}
        <div className="mt-5">
          <div
            className={`grid gap-4 ${
              viewMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {/* Editor Textarea */}
            {(viewMode === 'edit' || viewMode === 'split') && (
              <div className="relative flex flex-col">
                <div className="flex items-center justify-between px-2 pb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Edit3 className="h-3.5 w-3.5 text-indigo-500" />
                    Editor ({charCount} chars)
                  </span>
                  <span className="text-[11px] opacity-75">Auto-saved</span>
                </div>
                <textarea
                  id="text-workspace"
                  value={text}
                  onChange={handleOnChange}
                  onBlur={handleBlur}
                  rows={viewMode === 'split' ? 14 : 10}
                  className="w-full font-mono text-sm leading-relaxed p-4 rounded-2xl border border-slate-300 dark:border-slate-700/80 bg-white dark:bg-slate-950/80 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-indigo-500/80 dark:focus:ring-cyan-500/80 focus:border-transparent transition-all shadow-inner resize-y"
                  placeholder="Paste or type your text here to begin transforming..."
                />
              </div>
            )}

            {/* Markdown / Live Output Preview */}
            {(viewMode === 'preview' || viewMode === 'split') && (
              <div className="flex flex-col">
                <div className="flex items-center justify-between px-2 pb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Eye className="h-3.5 w-3.5 text-cyan-500" />
                    Live Markdown Preview
                  </span>
                  <span className="text-[11px] opacity-75">Real-time</span>
                </div>
                <div
                  className={`w-full p-4 rounded-2xl border border-slate-300 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-950/50 overflow-y-auto ${
                    viewMode === 'split' ? 'max-h-[350px] min-h-[350px]' : 'min-h-[250px]'
                  }`}
                >
                  {renderMarkdownPreview(text)}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Tabs for Toolbars */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200/80 dark:border-slate-800/80">
          {[
            { id: 'all', label: 'All Tools' },
            { id: 'case', label: 'Case Transformations' },
            { id: 'clean', label: 'Clean & Format' },
            { id: 'extract', label: 'Extract & Dev Code' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === tab.id
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Categorized Action Toolbars */}
        <div className="mt-4 space-y-4">
          {/* 1. Case Conversions */}
          {(activeCategory === 'all' || activeCategory === 'case') && (
            <div>
              <div className="flex items-center gap-1.5 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                <span>Case Converters</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleUppercase}
                  disabled={isTextEmpty}
                  className="btn-action btn-gradient-primary"
                  title="UPPERCASE"
                >
                  UPPERCASE
                </button>
                <button
                  onClick={handleLowercase}
                  disabled={isTextEmpty}
                  className="btn-action btn-gradient-primary"
                  title="lowercase"
                >
                  lowercase
                </button>
                <button
                  onClick={handleTitleCase}
                  disabled={isTextEmpty}
                  className="btn-action btn-gradient-primary"
                  title="Title Case (Capitalize Every Word)"
                >
                  Title Case
                </button>
                <button
                  onClick={handleSentenceCase}
                  disabled={isTextEmpty}
                  className="btn-action btn-gradient-primary"
                  title="Sentence case"
                >
                  Sentence Case
                </button>
                <button
                  onClick={handleCamelCase}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="camelCase"
                >
                  camelCase
                </button>
                <button
                  onClick={handleSnakeCase}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="snake_case"
                >
                  snake_case
                </button>
                <button
                  onClick={handleKebabCase}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="kebab-case"
                >
                  kebab-case
                </button>
                <button
                  onClick={handlePascalCase}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="PascalCase"
                >
                  PascalCase
                </button>
                <button
                  onClick={handleAlternatingCase}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="aLtErNaTiNg cAsE"
                >
                  aLtErNaTiNg
                </button>
              </div>
            </div>
          )}

          {/* 2. Clean & Format */}
          {(activeCategory === 'all' || activeCategory === 'clean') && (
            <div>
              <div className="flex items-center gap-1.5 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                <span>Sanitize & Format</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleRemoveExtraSpaces}
                  disabled={isTextEmpty}
                  className="btn-action btn-gradient-cyan"
                  title="Remove redundant spaces"
                >
                  Normalize Spaces
                </button>
                <button
                  onClick={handleRemoveEmptyLines}
                  disabled={isTextEmpty}
                  className="btn-action btn-gradient-cyan"
                  title="Remove blank lines"
                >
                  Remove Blank Lines
                </button>
                <button
                  onClick={handleRemoveLineBreaks}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="Join all lines into a single paragraph"
                >
                  Collapse Line Breaks
                </button>
                <button
                  onClick={handleRemoveDuplicates}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="Remove duplicate lines"
                >
                  Deduplicate Lines
                </button>
                <button
                  onClick={handleStripHtml}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="Strip HTML tags"
                >
                  Strip HTML
                </button>
                <button
                  onClick={handleSortLinesAZ}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="Sort lines alphabetically"
                >
                  Sort (A → Z)
                </button>
                <button
                  onClick={handleSortLinesZA}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="Sort lines reverse alphabetically"
                >
                  Sort (Z → A)
                </button>
                <button
                  onClick={handleAddLineNumbers}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="Toggle sequential line numbers (skips blank lines, avoids duplicates)"
                >
                  Number Lines (1, 2..)
                </button>
                <button
                  onClick={handleAddBulletPoints}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="Toggle bullet points (•) on non-empty lines"
                >
                  Bullet Points (•)
                </button>
                <button
                  onClick={handleRemoveNumbering}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="Strip all leading numbers, numbering repeats, and bullet symbols"
                >
                  Strip Numbers / Bullets
                </button>
              </div>
            </div>
          )}

          {/* 3. Extract & Code Tools */}
          {(activeCategory === 'all' || activeCategory === 'extract') && (
            <div>
              <div className="flex items-center gap-1.5 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                <span>Extract & Dev Code</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleExtractEmails}
                  disabled={isTextEmpty}
                  className="btn-action btn-gradient-purple"
                  title="Extract all email addresses"
                >
                  Extract Emails
                </button>
                <button
                  onClick={handleExtractUrls}
                  disabled={isTextEmpty}
                  className="btn-action btn-gradient-purple"
                  title="Extract all hyperlinks"
                >
                  Extract URLs
                </button>
                <button
                  onClick={handleExtractNumbers}
                  disabled={isTextEmpty}
                  className="btn-action btn-gradient-purple"
                  title="Extract all digits & numbers"
                >
                  Extract Numbers
                </button>
                <button
                  onClick={handleSlugify}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="Generate URL-friendly slug"
                >
                  Slugify
                </button>
                <button
                  onClick={handleBase64Encode}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="Base64 Encode"
                >
                  Base64 Encode
                </button>
                <button
                  onClick={handleBase64Decode}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="Base64 Decode"
                >
                  Base64 Decode
                </button>
                <button
                  onClick={handleJsonFormat}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="Format JSON with indentation"
                >
                  JSON Prettify
                </button>
                <button
                  onClick={handleJsonMinify}
                  disabled={isTextEmpty}
                  className="btn-action btn-glass-subtle"
                  title="Minify JSON string"
                >
                  JSON Minify
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Global Action Footer (Copy, TTS, Export, Clear) */}
        <div className="mt-7 pt-5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleCopy}
              disabled={isTextEmpty}
              className="btn-action btn-gradient-emerald"
              title="Copy to clipboard (Ctrl+Shift+C)"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied!' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handleSpeak}
              disabled={isTextEmpty}
              className={`btn-action ${
                isSpeaking
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'btn-gradient-amber'
              }`}
              title="Read text aloud with speech synthesis"
            >
              {isSpeaking ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              <span>{isSpeaking ? 'Stop Audio' : 'Read Aloud'}</span>
            </button>

            <button
              onClick={() => handleDownload('txt')}
              disabled={isTextEmpty}
              className="btn-action btn-glass-subtle"
              title="Download text file"
            >
              <Download className="h-4 w-4 text-slate-500" />
              <span>Export .TXT</span>
            </button>

            <button
              onClick={() => handleDownload('md')}
              disabled={isTextEmpty}
              className="btn-action btn-glass-subtle"
              title="Download Markdown file"
            >
              <FileCode className="h-4 w-4 text-slate-500" />
              <span>Export .MD</span>
            </button>
          </div>

          <div>
            <button
              onClick={handleClear}
              disabled={isTextEmpty}
              className="btn-action btn-danger"
              title="Clear all text content"
            >
              <Trash2 className="h-4 w-4" />
              <span>Clear Text</span>
            </button>
          </div>
        </div>
      </section>

      {/* Real-Time Live Analytics Dashboard */}
      <section className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        <div className="glass-panel p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase">Words</span>
            <FileText className="h-4 w-4 text-indigo-500" />
          </div>
          <p className="mt-2 text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
            {wordsArray.length}
          </p>
        </div>

        <div className="glass-panel p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase">Characters</span>
            <Hash className="h-4 w-4 text-cyan-500" />
          </div>
          <p className="mt-2 text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
            {charCount}
          </p>
          <span className="text-[10px] text-slate-400 mt-0.5">
            {charNoSpacesCount} no spaces
          </span>
        </div>

        <div className="glass-panel p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase">Sentences</span>
            <AlignLeft className="h-4 w-4 text-purple-500" />
          </div>
          <p className="mt-2 text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
            {sentenceCount}
          </p>
        </div>

        <div className="glass-panel p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase">Paragraphs</span>
            <FileSpreadsheet className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-2 text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
            {paragraphCount}
          </p>
        </div>

        <div className="glass-panel p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase">Reading Time</span>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <p className="mt-2 text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
            {readingTimeMin} <span className="text-xs font-normal text-slate-400">min</span>
          </p>
        </div>

        <div className="glass-panel p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase">Speaking Time</span>
            <Mic className="h-4 w-4 text-rose-500" />
          </div>
          <p className="mt-2 text-2xl sm:text-3xl font-extrabold font-display text-slate-900 dark:text-white">
            {speakingTimeMin} <span className="text-xs font-normal text-slate-400">min</span>
          </p>
        </div>
      </section>

      {/* Social Media & SEO Limit Progress Trackers */}
      <section className="grid gap-4 grid-cols-1 md:grid-cols-3">
        {/* Twitter / X tracker */}
        <div className="glass-panel p-5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-700 dark:text-slate-200">X (Twitter) Post</span>
            <span
              className={`font-mono ${
                charCount > twitterLimit ? 'text-rose-500 font-bold' : 'text-slate-500'
              }`}
            >
              {charCount} / {twitterLimit}
            </span>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                charCount > twitterLimit
                  ? 'bg-rose-500'
                  : charCount > 240
                  ? 'bg-amber-500'
                  : 'bg-indigo-500'
              }`}
              style={{ width: `${Math.min((charCount / twitterLimit) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* SEO Title Limit */}
        <div className="glass-panel p-5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-700 dark:text-slate-200">SEO Page Title</span>
            <span
              className={`font-mono ${
                charCount > seoTitleLimit ? 'text-rose-500 font-bold' : 'text-slate-500'
              }`}
            >
              {charCount} / {seoTitleLimit}
            </span>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                charCount > seoTitleLimit
                  ? 'bg-rose-500'
                  : 'bg-cyan-500'
              }`}
              style={{ width: `${Math.min((charCount / seoTitleLimit) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* SEO Meta Description */}
        <div className="glass-panel p-5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-700 dark:text-slate-200">SEO Meta Description</span>
            <span
              className={`font-mono ${
                charCount > seoDescLimit ? 'text-rose-500 font-bold' : 'text-slate-500'
              }`}
            >
              {charCount} / {seoDescLimit}
            </span>
          </div>
          <div className="mt-3 h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                charCount > seoDescLimit
                  ? 'bg-rose-500'
                  : 'bg-purple-500'
              }`}
              style={{ width: `${Math.min((charCount / seoDescLimit) * 100, 100)}%` }}
            />
          </div>
        </div>
      </section>

      {/* Top Keywords Density Visualizer */}
      <section className="glass-panel p-4 sm:p-6 overflow-hidden w-full max-w-full">
        <h2 className="font-display text-sm sm:text-base font-bold flex items-center gap-2">
          <Hash className="h-4 w-4 text-indigo-500 shrink-0" />
          <span>Keyword Density & Frequency</span>
        </h2>
        <div className="mt-3 flex flex-wrap gap-2 max-w-full overflow-hidden">
          {topKeywords.length > 0 ? (
            topKeywords.map((item, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs max-w-full min-w-0 overflow-hidden"
              >
                <span
                  className="font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[140px] sm:max-w-[220px]"
                  title={item.fullWord}
                >
                  {item.word}
                </span>
                <span className="px-1.5 py-0.5 rounded-md bg-indigo-500/15 text-indigo-600 dark:text-cyan-400 font-bold font-mono shrink-0 text-[11px]">
                  {item.count}x ({item.percent}%)
                </span>
              </div>
            ))
          ) : (
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Type or paste longer text to see keyword frequency metrics.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
