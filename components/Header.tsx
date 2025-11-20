import React from 'react';
import { PencilSquareIcon } from '@heroicons/react/24/solid';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between px-2">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-600 rounded-xl shadow-lg shadow-blue-500/30 text-white">
          <PencilSquareIcon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">ZenPad</h1>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Minimal Editor</p>
        </div>
      </div>
    </header>
  );
};