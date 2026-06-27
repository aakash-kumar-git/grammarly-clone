import React from 'react';
import { ArrowRight, Check, Trash2, HelpCircle } from 'lucide-react';

export default function SuggestionCard({ issue, onAccept, onIgnore }) {
  const { original, replacement, explanation, type } = issue;

  const badgeColors = {
    spelling: {
      bg: 'bg-red-500/10 dark:bg-red-500/20',
      text: 'text-red-600 dark:text-red-400',
      border: 'border-red-500/20',
      title: 'Spelling mistake'
    },
    grammar: {
      bg: 'bg-blue-500/10 dark:bg-blue-500/20',
      text: 'text-blue-600 dark:text-blue-400',
      border: 'border-blue-500/20',
      title: 'Grammar suggestion'
    },
    punctuation: {
      bg: 'bg-amber-500/10 dark:bg-amber-500/20',
      text: 'text-amber-600 dark:text-amber-400',
      border: 'border-amber-500/20',
      title: 'Punctuation edit'
    },
    clarity: {
      bg: 'bg-emerald-500/10 dark:bg-emerald-500/20',
      text: 'text-emerald-600 dark:text-emerald-400',
      border: 'border-emerald-500/20',
      title: 'Clarity improvement'
    }
  };

  const currentBadge = badgeColors[type] || badgeColors.grammar;

  return (
    <div className="group relative overflow-hidden rounded-xl border border-gray-200/60 dark:border-gray-800 bg-white/70 dark:bg-slate-900/60 p-4 transition-all duration-300 hover:shadow-md hover:border-gray-300 dark:hover:border-slate-700 backdrop-blur-sm">
      
      {/* Decorative vertical category accent line */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${
        type === 'spelling' ? 'bg-red-500' :
        type === 'grammar' ? 'bg-blue-500' :
        type === 'punctuation' ? 'bg-amber-500' : 'bg-emerald-500'
      }`} />

      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded border ${currentBadge.bg} ${currentBadge.text} ${currentBadge.border}`}>
          {currentBadge.title}
        </span>
        <button
          onClick={onIgnore}
          title="Dismiss suggestion"
          className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800"
        >
          <Trash2 size={13} />
        </button>
      </div>

      {/* Core Suggestion Compare */}
      <div className="flex items-center flex-wrap gap-2 text-sm font-medium mb-2.5">
        <span className="line-through text-red-500 dark:text-red-400/90 font-mono bg-red-500/5 dark:bg-red-500/10 px-1.5 py-0.5 rounded">
          {original}
        </span>
        <ArrowRight size={13} className="text-gray-400" />
        <span className="text-emerald-600 dark:text-emerald-400 font-bold font-mono bg-emerald-500/5 dark:bg-emerald-500/10 px-1.5 py-0.5 rounded">
          {replacement}
        </span>
      </div>

      {/* Explanation text */}
      <div className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-3 flex items-start space-x-1">
        <HelpCircle size={13} className="mt-0.5 text-gray-400 flex-shrink-0" />
        <span>{explanation}</span>
      </div>

      {/* Accept Action Button */}
      <button
        onClick={onAccept}
        className="w-full flex items-center justify-center space-x-1.5 py-2 px-3 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-semibold text-xs rounded-lg transition-all shadow-sm shadow-emerald-500/10"
      >
        <Check size={13} />
        <span>Accept Correction</span>
      </button>

    </div>
  );
}
