import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { LAUNCHPAD_CATEGORIES } from '../../constants/navigation';

export const Launchpad = ({ isOpen, onClose, language }) => {
  const [query, setQuery] = useState("");

  const filtered = LAUNCHPAD_CATEGORIES.map(cat => ({
    ...cat,
    apps: cat.apps.filter(app => {
      const title = typeof app.title === 'string' ? app.title : app.title[language] || app.title.ru;
      return title.toLowerCase().includes(query.toLowerCase());
    })
  })).filter(cat => cat.apps.length > 0);

  const getTitle = (item) => {
    if (!item) return '';
    return typeof item === 'string' ? item : item[language] || item.ru;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-3xl flex flex-col items-center pt-20 px-4 overflow-y-auto pb-28"
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <div className="w-full max-w-md relative mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" size={20} />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={language === 'ru' ? 'Поиск по ссылкам...' : 'Search links...'}
              className="w-full bg-gradient-to-r from-white/10 via-white/5 to-white/10 border border-white/20 rounded-2xl py-3 pl-12 pr-4 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-[#00e5ff]/40 transition-all text-lg"
            />
          </div>

          <div className="w-full max-w-6xl space-y-12">
            {filtered.map((cat, idx) => (
              <div key={idx}>
                <h3 className="text-white/40 text-[10px] font-black tracking-[0.4em] uppercase mb-5 ml-1">
                  {getTitle(cat.title)}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {cat.apps.map((app) => (
                    <a
                      key={app.id}
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-col items-center text-center p-3 rounded-2xl border border-white/10 bg-white/5 hover:bg-gradient-to-br hover:from-cyan-500/15 hover:to-purple-500/15 transition-all duration-300"
                    >
                      <div className="w-14 h-14 rounded-lg bg-white/10 flex items-center justify-center text-white/90 mb-2">
                        {React.cloneElement(app.icon, { size: 22 })}
                      </div>
                      <span className="text-xs text-white/80 font-medium truncate w-full px-1">
                        {getTitle(app.title)}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-xs text-white/40 text-center px-4">
            {language === 'ru' ? 'Контакты' : 'Contacts'}: <a href="mailto:sakovich7nb@gmail.com" className="text-cyan-300 hover:text-cyan-100">sakovich7nb@gmail.com</a>
          </div>

          <button
            onClick={onClose}
            className="fixed top-8 right-8 text-white/40 hover:text-white"
            aria-label={language === 'ru' ? 'Закрыть Launchpad' : 'Close launchpad'}
          >
            <X size={28} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};