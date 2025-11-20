import React, { useState, useRef, useCallback } from 'react';
import { Button } from './Button';
import { 
  DocumentPlusIcon, 
  ArrowDownTrayIcon, 
  ArrowUpTrayIcon,
  TrashIcon
} from '@heroicons/react/24/outline';

export const Notepad: React.FC = () => {
  const [text, setText] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
  };

  const handleNewNote = useCallback(() => {
    if (text.trim().length > 0) {
      const confirmClear = window.confirm("Are you sure you want to clear your current note?");
      if (!confirmClear) return;
    }
    setText('');
  }, [text]);

  const handleSaveNote = useCallback(() => {
    if (!text) return;
    
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    // Generate a simple timestamped filename
    const date = new Date();
    const filename = `note_${date.toISOString().slice(0,10)}.txt`;
    
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    
    // Cleanup
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [text]);

  const handleLoadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (typeof content === 'string') {
        setText(content);
      }
    };
    reader.readAsText(file);
    
    // Reset input so same file can be selected again if needed
    e.target.value = ''; 
  }, []);

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-white sticky top-0 z-10">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
          <Button 
            onClick={handleNewNote} 
            variant="danger" 
            icon={<DocumentPlusIcon className="w-5 h-5" />}
            label="New Note"
          />
          <div className="w-px h-6 bg-slate-200 mx-1" />
          <Button 
            onClick={handleLoadClick} 
            variant="secondary" 
            icon={<ArrowUpTrayIcon className="w-5 h-5" />}
            label="Load"
          />
          <Button 
            onClick={handleSaveNote} 
            variant="primary" 
            icon={<ArrowDownTrayIcon className="w-5 h-5" />}
            label="Save"
            disabled={text.length === 0}
          />
        </div>
        <div className="text-xs font-medium text-slate-400 hidden sm:block">
          {text.length} chars
        </div>
      </div>

      {/* Editor Area */}
      <textarea
        className="flex-grow w-full p-6 text-lg leading-relaxed text-slate-700 placeholder-slate-300 resize-none focus:outline-none bg-white font-mono sm:font-sans"
        placeholder="Start typing your thoughts here..."
        value={text}
        onChange={handleTextChange}
        spellCheck={false}
      />

      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".txt"
        className="hidden"
      />
    </div>
  );
};