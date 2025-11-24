import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, onSubmit, disabled }) => {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="relative">
      <div className="absolute left-3 top-3.5 text-gray-400">
        <Sparkles className="w-5 h-5" />
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Describe how to change the image..."
        disabled={disabled}
        className="w-full pl-10 pr-14 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none h-28 text-gray-700 shadow-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed"
      />
      <button
        onClick={onSubmit}
        disabled={disabled || !value.trim()}
        className="absolute right-3 bottom-3 p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:hover:bg-indigo-600 transition-colors shadow-sm"
        title="Generate"
      >
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
};