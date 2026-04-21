import React from 'react';
import { History, Settings } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <nav className="font-headline font-semibold tracking-tight w-full top-0 bg-[#f2f4f6] dark:bg-slate-900 flex justify-between items-center px-6 h-16 shrink-0 z-50 relative border-b border-outline-variant/20">
      <div className="flex items-center gap-8">
        <div className="text-xl font-extrabold text-[#191c1e] dark:text-white">
          HR Workflow Designer
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm">
          <a className="text-[#0242A1] border-b-2 border-[#0242A1] pb-1 hover:bg-[#f2f4f6] dark:hover:bg-slate-800 transition-colors duration-200" href="#">Workflows</a>
          <a className="text-slate-500 hover:text-slate-700 hover:bg-[#f2f4f6] dark:hover:bg-slate-800 transition-colors duration-200 pb-1" href="#">Drafts</a>
          <a className="text-slate-500 hover:text-slate-700 hover:bg-[#f2f4f6] dark:hover:bg-slate-800 transition-colors duration-200 pb-1" href="#">Analytics</a>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-slate-500 hover:text-slate-700 transition-colors duration-200">
          <History size={20} />
        </button>
        <button className="text-slate-500 hover:text-slate-700 transition-colors duration-200">
          <Settings size={20} />
        </button>
        <button className="bg-surface-container-high text-on-surface font-body font-medium px-4 py-2 text-sm rounded-md hover:bg-surface-variant transition-colors duration-200">
          Save
        </button>
        <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary font-body font-medium px-4 py-2 text-sm rounded-md hover:opacity-90 transition-opacity duration-200 shadow-sm">
          Deploy
        </button>
        <div className="w-8 h-8 rounded-full bg-slate-300 ml-2 overflow-hidden flex items-center justify-center text-xs font-bold text-slate-600">
          HR
        </div>
      </div>
    </nav>
  );
};
