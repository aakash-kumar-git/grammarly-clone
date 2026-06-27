import React, { useState } from 'react';
import { Key, X, Check, ExternalLink } from 'lucide-react';
import { saveApiKey, getApiKey } from '../services/gemini';

export default function ApiKeyModal({ isOpen, onClose, onSave }) {
  const [key, setKey] = useState(getApiKey());
  const [status, setStatus] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    saveApiKey(key.trim());
    setStatus('success');
    setTimeout(() => {
      setStatus('');
      onSave();
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300">
      <div className="w-full max-w-md overflow-hidden rounded-2xl glass-light dark:glass-dark shadow-2xl transition-all scale-100 border border-white/20 dark:border-white/10">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-lg">
              <Key size={18} />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              Gemini API Key
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
            To use this Grammarly Clone, you need a Gemini API Key. You can generate one for free in the Google AI Studio.
          </p>

          <a 
            href="https://aistudio.google.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            <span>Get a free key from Google AI Studio</span>
            <ExternalLink size={12} />
          </a>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-gray-600 dark:text-gray-300">
              API Key
            </label>
            <input
              type="password"
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="AIzaSy..."
              className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-gray-900 dark:text-gray-100 transition-all"
              required
            />
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={status === 'success'}
              className="flex items-center justify-center space-x-2 px-5 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 dark:active:bg-emerald-600 rounded-xl transition-all shadow-lg shadow-emerald-600/10"
            >
              {status === 'success' ? (
                <>
                  <Check size={16} />
                  <span>Saved!</span>
                </>
              ) : (
                <span>Save Key</span>
              )}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
