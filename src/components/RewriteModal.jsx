import React from 'react';
import { X, Sparkles, Check, Undo2 } from 'lucide-react';

export default function RewriteModal({ isOpen, onClose, originalText, rewrittenText, onApply, mode }) {
  if (!isOpen) return null;

  const modeTitles = {
    professional: 'Professional Tone Rewrite',
    casual: 'Casual Tone Rewrite',
    shorten: 'Shortened Text Suggestion',
    expand: 'Expanded Text Suggestion',
    clarity: 'Clarity Enhancement',
    punctuation: 'Punctuation & Structure Correction'
  };

  const currentTitle = modeTitles[mode] || 'AI Smart Rewrite';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300">
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl glass-light dark:glass-dark shadow-2xl transition-all scale-100 border border-white/20 dark:border-white/10">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-purple-500/10 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 rounded-lg">
              <Sparkles size={18} className="animate-spin" style={{ animationDuration: '3s' }} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              {currentTitle}
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X size={18} />
          </button>
        </div>

        {/* Comparison Body */}
        <div className="p-6 space-y-4">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Original Text Box */}
            <div className="flex flex-col space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                Original Text
              </span>
              <div className="flex-1 p-4 bg-gray-50/50 dark:bg-gray-900/40 border border-gray-100 dark:border-gray-850 rounded-xl text-sm text-gray-600 dark:text-gray-300 min-h-[140px] max-h-[220px] overflow-y-auto leading-relaxed">
                {originalText}
              </div>
            </div>

            {/* Rewritten Text Box */}
            <div className="flex flex-col space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-500 dark:text-emerald-400">
                AI Suggestion
              </span>
              <div className="flex-1 p-4 bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 dark:border-emerald-500/10 rounded-xl text-sm text-gray-900 dark:text-white min-h-[140px] max-h-[220px] overflow-y-auto leading-relaxed font-medium">
                {rewrittenText}
              </div>
            </div>

          </div>

          <p className="text-xs text-gray-400 dark:text-gray-500 leading-normal">
            Applying this suggestion will overwrite the selected text or entire content in the main editor.
          </p>

          {/* Action Footer */}
          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              onClick={onClose}
              className="flex items-center space-x-1.5 px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              <Undo2 size={15} />
              <span>Discard</span>
            </button>
            <button
              onClick={onApply}
              className="flex items-center justify-center space-x-2 px-6 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:active:bg-emerald-600 rounded-xl transition-all shadow-lg shadow-emerald-600/10"
            >
              <Check size={16} />
              <span>Insert Suggestion</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
