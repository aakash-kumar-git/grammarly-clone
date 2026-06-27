import React from 'react';
import { Sparkles, Sun, Moon, Key, CheckCircle, AlertCircle } from 'lucide-react';
import { getApiKey } from '../services/gemini';

export default function Navbar({ darkMode, setDarkMode, onOpenApiKeyModal }) {
  const hasKey = !!getApiKey();

  return (
    <header className="sticky top-0 z-40 w-full glass-light dark:glass-dark border-b border-gray-200/50 dark:border-gray-800/50 shadow-premium dark:shadow-premium-dark transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white shadow-md shadow-emerald-500/20">
            <Sparkles size={18} className="animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-1.5 m-0 leading-none">
              <span>grammarly</span>
              <span className="text-emerald-500 dark:text-emerald-400 font-extrabold text-sm px-1.5 py-0.5 rounded-md bg-emerald-500/10 dark:bg-emerald-500/20">AI</span>
            </h1>
            <p className="text-[10px] font-medium text-gray-400 dark:text-gray-500 mt-0.5">Proofreading & Rewrite</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3">
          
          {/* API Status Badge */}
          <button
            onClick={onOpenApiKeyModal}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              hasKey 
                ? 'bg-emerald-500/5 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/10'
                : 'bg-amber-500/5 text-amber-600 dark:text-amber-400 border-amber-500/20 hover:bg-amber-500/10 animate-bounce'
            }`}
          >
            {hasKey ? (
              <>
                <CheckCircle size={12} className="text-emerald-500" />
                <span>Gemini Ready</span>
              </>
            ) : (
              <>
                <AlertCircle size={12} className="text-amber-500" />
                <span>Configure API Key</span>
              </>
            )}
          </button>

          {/* Settings / API Key Config */}
          <button
            onClick={onOpenApiKeyModal}
            title="Configure Gemini API Key"
            className="p-2 text-gray-500 hover:text-emerald-500 dark:text-gray-400 dark:hover:text-emerald-400 transition-colors rounded-xl hover:bg-gray-100/80 dark:hover:bg-gray-800/80"
          >
            <Key size={18} />
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="p-2 text-gray-500 hover:text-emerald-500 dark:text-gray-400 dark:hover:text-emerald-400 transition-all duration-300 rounded-xl hover:bg-gray-100/80 dark:hover:bg-gray-800/80 transform hover:rotate-12"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

        </div>

      </div>
    </header>
  );
}
