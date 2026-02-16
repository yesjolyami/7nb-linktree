import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { LAUNCHPAD_CATEGORIES } from '../../constants/navigation';

export const Launchpad = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");

  const filtered = LAUNCHPAD_CATEGORIES.map(cat => ({
    ...cat,
    apps: cat.apps.filter(app => app.title.toLowerCase().includes(query.toLowerCase()))
  })).filter(cat => cat.apps.length > 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }} 
          animate={{ opacity: 1, scale: 1 }} 
          exit={{ opacity: 0, scale: 1.1 }}
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-3xl flex flex-col items-center pt-20 px-4 overflow-y-auto pb-32"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <div className="w-full max-w-md relative mb-12">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={20} />
            <input 
              autoFocus 
              value={query} 
              onChange={(e) => setQuery(e.target.value)} 
              placeholder="Поиск..." 
              className="w-full bg-white/10 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-white/20 transition-all text-lg"
            />
          </div>
          
          <div className="w-full max-w-5xl space-y-16">
            {filtered.map((cat, idx) => (
              <div key={idx}>
                <h3 className="text-white/20 text-[10px] font-black tracking-[0.4em] uppercase mb-8 ml-4">{cat.title}</h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-y-10">
                  {cat.apps.map((app) => (
                    <a key={app.id} href={app.url} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
                      <div className="w-16 h-16 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 group-hover:bg-white group-hover:text-black transition-all duration-300">
                        {React.cloneElement(app.icon, { size: 28 })}
                      </div>
                      <span className="mt-3 text-[11px] text-white/50 group-hover:text-white font-medium text-center truncate w-full px-2">
                        {app.title}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <button onClick={onClose} className="fixed top-8 right-8 text-white/20 hover:text-white"><X size={32} /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};