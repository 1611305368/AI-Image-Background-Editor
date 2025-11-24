import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingOverlay: React.FC = () => {
  return (
    <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center rounded-xl">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
            <Loader2 className="w-6 h-6 text-indigo-600 animate-pulse" />
        </div>
      </div>
      <p className="mt-4 text-indigo-900 font-medium animate-pulse">Generating image...</p>
      <p className="text-xs text-indigo-400 mt-1">This may take a few seconds</p>
    </div>
  );
};