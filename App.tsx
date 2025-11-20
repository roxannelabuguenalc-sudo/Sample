import React from 'react';
import { Notepad } from './components/Notepad';
import { Header } from './components/Header';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-50 text-slate-800">
      <div className="w-full max-w-4xl flex flex-col gap-6 h-[85vh]">
        <Header />
        <main className="flex-grow relative flex flex-col bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-slate-200/80">
          <Notepad />
        </main>
        <footer className="text-center text-slate-400 text-sm">
          <p>ZenPad &copy; {new Date().getFullYear()} &bull; Minimal Text Editor</p>
        </footer>
      </div>
    </div>
  );
};

export default App;