import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, Copy, Check, Trash2, RefreshCw, AlertTriangle, 
  HelpCircle, FileText, Settings, AlignLeft, Clock, Keyboard
} from 'lucide-react';
import Navbar from './components/Navbar';
import SuggestionCard from './components/SuggestionCard';
import RewriteModal from './components/RewriteModal';
import ApiKeyModal from './components/ApiKeyModal';
import { checkGrammar, rewriteText, getApiKey } from './services/gemini';

export default function App() {
  const [text, setText] = useState('');
  const [issues, setIssues] = useState([]);
  const [checking, setChecking] = useState(false);
  const [rewriting, setRewriting] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  
  // Modals
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);
  const [isRewriteModalOpen, setIsRewriteModalOpen] = useState(false);
  const [rewriteMode, setRewriteMode] = useState('');
  const [rewrittenText, setRewrittenText] = useState('');

  // Debouncing live proofreading
  const typingTimeoutRef = useRef(null);

  // Sync dark mode class with documentElement
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Check key on mount to alert user
  useEffect(() => {
    if (!getApiKey()) {
      setIsApiKeyModalOpen(true);
    }
  }, []);

  // Handle typing to trigger automatic grammar check
  const handleTextChange = (e) => {
    const val = e.target.value;
    setText(val);
    setError('');

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    if (!val.trim()) {
      setIssues([]);
      return;
    }

    // Debounce grammar checking for 1.5s after typing stops
    typingTimeoutRef.current = setTimeout(() => {
      triggerGrammarCheck(val);
    }, 1500);
  };

  const triggerGrammarCheck = async (content = text) => {
    if (!content.trim()) return;
    if (!getApiKey()) {
      setError('Please add a Gemini API Key first.');
      setIsApiKeyModalOpen(true);
      return;
    }

    setChecking(true);
    setError('');
    try {
      const results = await checkGrammar(content);
      setIssues(results);
    } catch (err) {
      setError(err.message || 'Failed to proofread text.');
    } finally {
      setChecking(false);
    }
  };

  const handleRewrite = async (mode) => {
    if (!text.trim()) {
      setError('Please write or paste some text first.');
      return;
    }
    if (!getApiKey()) {
      setError('Please add a Gemini API Key first.');
      setIsApiKeyModalOpen(true);
      return;
    }

    setRewriting(true);
    setError('');
    try {
      const rewritten = await rewriteText(text, mode);
      setRewriteMode(mode);
      setRewrittenText(rewritten);
      setIsRewriteModalOpen(true);
    } catch (err) {
      setError(err.message || 'Failed to rewrite text.');
    } finally {
      setRewriting(false);
    }
  };

  const handleApplyRewrite = () => {
    setText(rewrittenText);
    setIsRewriteModalOpen(false);
    // Re-trigger check on updated text
    triggerGrammarCheck(rewrittenText);
  };

  const handleAcceptCorrection = (issue) => {
    setText(prev => {
      const index = prev.toLowerCase().indexOf(issue.original.toLowerCase());
      if (index === -1) return prev;
      return prev.substring(0, index) + issue.replacement + prev.substring(index + issue.original.length);
    });
    setIssues(prev => prev.filter(i => i !== issue));
  };

  const handleIgnoreCorrection = (issue) => {
    setIssues(prev => prev.filter(i => i !== issue));
  };

  const handleCopy = () => {
    if (!text.trim()) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setText('');
    setIssues([]);
    setError('');
  };

  // Text Stats
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-slate-950 font-sans transition-colors duration-300">
      
      {/* Navbar */}
      <Navbar 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        onOpenApiKeyModal={() => setIsApiKeyModalOpen(true)} 
      />

      {/* Main Panel Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row gap-6">
        
        {/* Editor Side */}
        <section className="flex-1 flex flex-col space-y-4 min-w-0">
          
          {/* Main Card Wrapper */}
          <div className="flex-1 flex flex-col rounded-2xl bg-white dark:bg-slate-900 border border-gray-200/60 dark:border-slate-800 shadow-premium dark:shadow-premium-dark overflow-hidden relative min-h-[500px]">
            
            {/* Editor Top Bar Controls */}
            <div className="px-5 py-3 border-b border-gray-100 dark:border-slate-800/80 flex items-center justify-between bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm">
              <div className="flex items-center space-x-2 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                <FileText size={14} />
                <span>Text Editor</span>
              </div>

              <div className="flex items-center space-x-2">
                {/* Manual Refresh Check */}
                <button
                  onClick={() => triggerGrammarCheck()}
                  disabled={checking || !text.trim()}
                  title="Check text grammar"
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 disabled:opacity-50 disabled:hover:bg-gray-100 transition-all cursor-pointer"
                >
                  <RefreshCw size={12} className={checking ? 'animate-spin' : ''} />
                  <span>{checking ? 'Analyzing...' : 'Run Proofreader'}</span>
                </button>

                {/* Clear */}
                <button
                  onClick={handleClear}
                  disabled={!text.trim()}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-gray-400 hover:text-red-500 hover:bg-red-500/5 dark:hover:bg-red-500/10 transition-all disabled:opacity-30 disabled:hover:bg-transparent"
                >
                  Clear All
                </button>
              </div>
            </div>

            {/* Error Message banner */}
            {error && (
              <div className="px-5 py-3 bg-red-500/10 dark:bg-red-500/20 border-b border-red-500/20 text-xs text-red-600 dark:text-red-400 flex items-center space-x-2 font-medium">
                <AlertTriangle size={14} className="flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Textarea Input area */}
            <div className="flex-1 relative flex flex-col p-5">
              <textarea
                value={text}
                onChange={handleTextChange}
                placeholder="Start writing or paste your text here (e.g., 'They has some dogs that runs fastly.') to see live spelling, grammar, and style suggestions..."
                className="flex-1 w-full bg-transparent border-0 outline-none resize-none text-base leading-relaxed text-gray-800 dark:text-slate-100 placeholder-gray-400 dark:placeholder-gray-600 focus:ring-0"
              />

              {/* Floating Copy Button */}
              {text.trim() && (
                <button
                  onClick={handleCopy}
                  className={`absolute right-5 bottom-20 p-2.5 rounded-xl border shadow-md flex items-center justify-center transition-all ${
                    copied
                      ? 'bg-emerald-500 text-white border-emerald-500 scale-105'
                      : 'bg-white dark:bg-slate-800 text-gray-500 hover:text-emerald-500 border-gray-200 dark:border-slate-700 hover:scale-105'
                  }`}
                  title="Copy formatted text"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              )}
            </div>

            {/* Sticky Actions Toolbar (Rewrite panel) */}
            <div className="sticky bottom-0 w-full px-5 py-4 border-t border-gray-100 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md flex flex-wrap gap-2 items-center justify-between">
              
              {/* Rewrite Options Tones */}
              <div className="flex flex-wrap gap-1.5 items-center">
                <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 mr-1.5 flex items-center gap-1">
                  <Sparkles size={12} className="text-purple-500 animate-pulse" />
                  Rewrite Mode:
                </span>
                <button
                  onClick={() => handleRewrite('professional')}
                  disabled={rewriting || !text.trim()}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-500/5 hover:bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/10 hover:border-purple-500/20 active:scale-95 transition-all disabled:opacity-40"
                >
                  💼 Professional
                </button>
                <button
                  onClick={() => handleRewrite('casual')}
                  disabled={rewriting || !text.trim()}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/5 hover:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/10 hover:border-indigo-500/20 active:scale-95 transition-all disabled:opacity-40"
                >
                  ☕ Casual
                </button>
                <button
                  onClick={() => handleRewrite('shorten')}
                  disabled={rewriting || !text.trim()}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/5 hover:bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/10 hover:border-sky-500/20 active:scale-95 transition-all disabled:opacity-40"
                >
                  ✂️ Shorten
                </button>
                <button
                  onClick={() => handleRewrite('expand')}
                  disabled={rewriting || !text.trim()}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/10 hover:border-emerald-500/20 active:scale-95 transition-all disabled:opacity-40"
                >
                  📝 Expand
                </button>
                <button
                  onClick={() => handleRewrite('clarity')}
                  disabled={rewriting || !text.trim()}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/5 hover:bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/10 hover:border-rose-500/20 active:scale-95 transition-all disabled:opacity-40"
                >
                  🎯 Improve Clarity
                </button>
                <button
                  onClick={() => handleRewrite('punctuation')}
                  disabled={rewriting || !text.trim()}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/5 hover:bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/10 hover:border-amber-500/20 active:scale-95 transition-all disabled:opacity-40"
                >
                  🔤 Fix Punctuation
                </button>
              </div>

              {/* Loader indicator for rewrite processing */}
              {rewriting && (
                <div className="flex items-center space-x-1.5 text-xs text-purple-600 dark:text-purple-400 font-semibold animate-pulse">
                  <RefreshCw size={12} className="animate-spin" />
                  <span>Rewriting...</span>
                </div>
              )}
            </div>

          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-4 px-2">
            <div className="flex items-center space-x-2 py-2 px-3 bg-white/40 dark:bg-slate-900/40 border border-gray-200/50 dark:border-slate-800/60 rounded-xl">
              <AlignLeft size={14} className="text-gray-400" />
              <span className="text-xs text-gray-500 dark:text-gray-400">
                <strong>{wordCount}</strong> words
              </span>
            </div>
            <div className="flex items-center space-x-2 py-2 px-3 bg-white/40 dark:bg-slate-900/40 border border-gray-200/50 dark:border-slate-800/60 rounded-xl">
              <Keyboard size={14} className="text-gray-400" />
              <span className="text-xs text-gray-500 dark:text-gray-400">
                <strong>{charCount}</strong> characters
              </span>
            </div>
            <div className="flex items-center space-x-2 py-2 px-3 bg-white/40 dark:bg-slate-900/40 border border-gray-200/50 dark:border-slate-800/60 rounded-xl">
              <Clock size={14} className="text-gray-400" />
              <span className="text-xs text-gray-500 dark:text-gray-400">
                <strong>{readingTime}</strong> min read
              </span>
            </div>
          </div>

        </section>

        {/* Suggestions Sidebar panel */}
        <aside className="w-full lg:w-80 flex flex-col space-y-4">
          
          <div className="p-4 bg-white dark:bg-slate-900 border border-gray-200/60 dark:border-slate-800 rounded-2xl shadow-premium dark:shadow-premium-dark flex-1 flex flex-col min-h-[400px]">
            <h4 className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-4 flex items-center justify-between">
              <span>Suggestions</span>
              {issues.length > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-red-500/10 text-red-600 dark:text-red-400 text-[10px] font-extrabold border border-red-500/20">
                  {issues.length} Issues
                </span>
              )}
            </h4>

            {/* List Wrapper */}
            <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
              
              {/* Live checking shimmer loading state */}
              {checking ? (
                <div className="space-y-3">
                  {[1, 2].map((n) => (
                    <div key={n} className="p-4 rounded-xl border border-gray-100 dark:border-slate-800 animate-pulse space-y-3">
                      <div className="h-4 bg-gray-200 dark:bg-slate-800 rounded-md w-1/3" />
                      <div className="h-6 bg-gray-100 dark:bg-slate-800 rounded-md w-2/3" />
                      <div className="h-3 bg-gray-100 dark:bg-slate-800 rounded-md w-full" />
                    </div>
                  ))}
                </div>
              ) : issues.length > 0 ? (
                issues.map((issue, idx) => (
                  <SuggestionCard
                    key={idx}
                    issue={issue}
                    onAccept={() => handleAcceptCorrection(issue)}
                    onIgnore={() => handleIgnoreCorrection(issue)}
                  />
                ))
              ) : (
                /* Empty placeholder state */
                <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500 dark:text-emerald-400">
                    <Check size={28} />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm text-gray-800 dark:text-gray-200">
                      All clean and clear!
                    </h5>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 leading-relaxed">
                      No spelling, grammar, or clarity issues found. Type to start proofreading.
                    </p>
                  </div>
                </div>
              )}

            </div>

          </div>

        </aside>

      </main>

      {/* Modals */}
      <ApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        onSave={() => triggerGrammarCheck()}
      />

      <RewriteModal
        isOpen={isRewriteModalOpen}
        onClose={() => setIsRewriteModalOpen(false)}
        originalText={text}
        rewrittenText={rewrittenText}
        onApply={handleApplyRewrite}
        mode={rewriteMode}
      />

    </div>
  );
}
