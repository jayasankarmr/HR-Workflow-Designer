import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-md font-body text-xs uppercase tracking-widest fixed bottom-0 right-0 w-full z-40 border-t border-[#191c1e]/10 shadow-lg flex justify-between items-center px-8 py-2 h-10">
      <div className="text-slate-500">
        © 2026 HR Logic Canvas Prototype
      </div>
      <div className="flex items-center gap-6">
        <a className="text-slate-500 hover:text-[#0242A1] cursor-pointer transition-colors duration-200" href="#">View Logs</a>
        <a className="text-slate-500 hover:text-[#0242A1] cursor-pointer transition-colors duration-200" href="#">Live Console</a>
      </div>
    </footer>
  );
};
