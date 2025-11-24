import React from 'react';
import { Wand2 } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
            <Wand2 className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
            Gemini Edit
          </h1>
        </div>
        <div className="flex items-center gap-4">
           <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Documentation</a>
           <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Support</a>
        </div>
      </div>
    </header>
  );
};