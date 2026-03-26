import { useState, useEffect } from 'react';
import { motion, useMotionValue, AnimatePresence } from 'framer-motion';
import { Youtube, BookOpen, ShoppingBag, DollarSign, ExternalLink, Mail } from 'lucide-react';

import { DOCK_APPS } from './constants/navigation';
import { Logo7NB, LaunchpadIcon } from './components/UI/Icons';
import { DockItem } from './components/Dock/Dock';
import { Launchpad } from './components/Launchpad/Launchpad';

export default function App() {
  const mouseX = useMotionValue(Infinity);
  const [isLaunchOpen, setIsLaunchOpen] = useState(false);
  const [language, setLanguage] = useState('ru');
  
  // Состояние для прелоадера
  const [isLoading, setIsLoading] = useState(true);

  // Имитация загрузки приложения (2 секунды)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000); // Можете изменить время под свои нужды
    return () => clearTimeout(timer);
  }, []);

  const t = {
    ru: {
      brand: '7NB',
      contacts: 'Связаться',
      latest: 'ПОСЛЕДНЕЕ ВИДЕО',
      latestNews: 'НОВОСТНОЙ ДАЙДЖЕСТ',
      donate: 'Поддержать',
      donateDesc: 'Прямая ссылка на DonationAlerts для развития системы.',
      buyBooks: 'Приобрести',
      books: 'Библиотека',
      merch: 'Мерч',
      merchDesc: 'Эксклюзивная коллекция одежды и аксессуаров.',
      wip: 'Печатные и цифровые издания. В разработке.',
      launchpad: 'Launchpad',
      toggle: 'ENG 🇬🇧',
    },
    en: {
      brand: '7NB',
      contacts: 'Contact',
      latest: 'LATEST VIDEO',
      latestNews: 'NEWS DIGEST',
      donate: 'Support',
      donateDesc: 'Direct link to DonationAlerts to support the system.',
      buyBooks: 'Purchase',
      books: 'Library',
      merch: 'Merch',
      merchDesc: 'Exclusive collection of apparel and accessories.',
      wip: 'Print and digital editions. In progress.',
      launchpad: 'Launchpad',
      toggle: 'RUS 🇷🇺',
    }
  }[language];

  // Анимация основного контента (появляется только после скрытия прелоадера)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2 // Небольшая задержка после ухода прелоадера
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <>
      {/* ПРЕЛОАДЕР */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#000]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 0.8, 
                ease: "easeOut" 
              }}
              className="relative flex items-center justify-center"
            >
              {/* Эффект свечения под логотипом/текстом */}
              <div className="absolute inset-0 bg-white/10 blur-[40px] rounded-full animate-pulse" />
              
              {/* Здесь используется ваш компонент. Если нужен именно Icon.jsx, замените <Logo7NB /> на <Icon /> */}
              <Logo7NB className="w-32 sm:w-48 text-white relative z-10" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ОСНОВНОЕ ПРИЛОЖЕНИЕ (Блокируем скролл пока идет загрузка) */}
      <div className={`min-h-screen w-full flex flex-col bg-[#000] text-white font-sans overflow-x-hidden selection:bg-white/20 ${isLoading ? 'h-screen overflow-hidden' : ''}`}>
        <Launchpad isOpen={isLaunchOpen} onClose={() => setIsLaunchOpen(false)} language={language} />

        {/* Фоновые эффекты */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay" />
          <div className="absolute top-[-10%] left-[-10%] w-[60%] md:w-[40%] h-[40%] bg-blue-500/10 blur-[100px] md:blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] md:w-[40%] h-[40%] bg-purple-500/10 blur-[100px] md:blur-[120px] rounded-full" />
        </div>

        {/* Шапка */}
        <motion.header 
          initial={{ y: -50, opacity: 0 }}
          animate={!isLoading ? { y: 0, opacity: 1 } : { y: -50, opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="fixed top-0 w-full z-40 px-4 sm:px-6 py-3 sm:py-4 flex justify-between items-center bg-black/20 backdrop-blur-xl border-b border-white/5 shadow-2xl"
        >
          <div className="flex gap-4 items-center">
            <span className="text-[10px] sm:text-[11px] font-black tracking-widest uppercase">{t.brand}</span>
          </div>

          <div className="flex gap-4 sm:gap-6 items-center font-mono text-[10px] sm:text-[11px]">
            <button
              onClick={() => setLanguage((prev) => (prev === 'ru' ? 'en' : 'ru'))}
              className="px-3 py-1.5 sm:py-1 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all active:scale-95 text-[9px] sm:text-[10px] font-bold"
            >
              {t.toggle}
            </button>
          </div>
        </motion.header>

        <motion.main
          variants={containerVariants}
          initial="hidden"
          animate={!isLoading ? "visible" : "hidden"} // Анимация запускается только после загрузки
          className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-10 flex flex-col gap-6 sm:gap-8"
        >
          {/* Лого и почта */}
          <motion.div variants={itemVariants} className="flex flex-col items-center mb-2 sm:mb-4 text-center">
            <div className="relative group w-24 sm:w-auto">
               <div className="absolute inset-0 transition-all rounded-full" />
               <Logo7NB className="relative transform group-hover:scale-105 transition-transform duration-500 w-full h-auto" />
            </div>
            <a
              href="mailto:sakovich7nb@gmail.com"
              className="mt-4 sm:mt-6 flex items-center justify-center gap-2 text-[10px] sm:text-[11px] text-white/50 hover:text-white transition-colors tracking-wide bg-white/5 px-3 sm:px-4 py-2 rounded-full border border-white/5 max-w-full break-all"
            >
              <Mail size={12} className="flex-shrink-0" /> 
              <span className="truncate">{t.contacts}: sakovich7nb@gmail.com</span>
            </a>
          </motion.div>

          {/* Секция видео */}
        <motion.section variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <VideoCard icon={<Youtube size={16} sm:size={18} />} title={t.latest} src="https://www.youtube.com/embed/7Nwrv7fAdOQ" />
          <VideoCard icon={<Youtube size={16} sm:size={18} />} title={t.latestNews} src="https://www.youtube.com/embed/6-9U-nsOCRc" />
        </motion.section>

          {/* Секция карточек (Донат, Книги, Мерч) */}
          <motion.section variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Донат */}
            <div className="lg:col-span-1 group p-5 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] bg-gradient-to-br from-white/10 to-transparent border border-white/10 backdrop-blur-md hover:border-white/20 transition-all duration-500 flex flex-col">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-yellow-400/10 flex items-center justify-center mb-4 sm:mb-6 text-yellow-400 group-hover:scale-110 transition-transform">
                <DollarSign size={20} className="sm:w-6 sm:h-6" />
              </div>
              <h3 className="text-base sm:text-lg font-bold mb-2 tracking-tight">{t.donate}</h3>
              <p className="text-xs sm:text-sm text-white/50 leading-relaxed mb-6 sm:mb-8 flex-1">{t.donateDesc}</p>
              <a href="https://www.donationalerts.com/r/7nb" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between w-full px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-yellow-400 text-black font-black text-xs sm:text-sm hover:bg-yellow-300 transition-colors">
                DonationAlerts <ExternalLink size={14} className="sm:w-4 sm:h-4" />
              </a>
            </div>

            {/* Книги и Мерч */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
               <GlassCard
                icon={<BookOpen size={18} className="text-cyan-400 sm:w-5 sm:h-5" />}
                title={t.books}
                desc={t.wip}
                btnText={t.buyBooks}
               />
               <GlassCard
                icon={<ShoppingBag size={18} className="text-purple-400 sm:w-5 sm:h-5" />}
                title={t.merch}
                desc={t.merchDesc}
                btnText={t.merch}
               />
            </div>
          </motion.section>
        </motion.main>

        {/* Подвал */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={!isLoading ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="w-full relative z-20 pb-28 sm:pb-32 pt-6 sm:pt-10 mt-auto"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 py-6 border-t border-white/10 text-white/50 text-[10px] sm:text-[12px] text-center md:text-left">
              <div className="flex flex-col md:flex-row items-center gap-2 font-mono tracking-wider">
                <span className="font-bold text-white/70">{t.brand}</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <span>DESIGNED & DEVELOPED BY</span>
                <a
                  href="https://t.me/JolyMento"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-cyan-500/10 hover:border-cyan-500/30 transition-all duration-300"
                >
                  <span className="font-bold text-white/80 group-hover:text-cyan-300 transition-colors text-[10px] sm:text-[12px]">
                    жоли
                  </span>
                  <span className="bg-black/30 p-1 rounded-full text-white/40 group-hover:text-cyan-300 group-hover:bg-cyan-500/20 transition-all duration-300">
                    <ExternalLink size={10} />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </motion.footer>

        {/* Dock Panel */}
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={!isLoading ? { y: 0, opacity: 1 } : { y: 100, opacity: 0 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.3, delay: 0.4 }}
          className="fixed bottom-4 sm:bottom-8 left-0 right-0 z-50 flex justify-center px-2 sm:px-4 w-full"
        >
          <div className="max-w-[100vw] overflow-x-auto overflow-y-visible no-scrollbar px-2 pb-2">
            <div
              onMouseMove={(e) => mouseX.set(e.pageX)}
              onMouseLeave={() => mouseX.set(Infinity)}
              className="flex items-end gap-1.5 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 rounded-[2rem] sm:rounded-[2.5rem] bg-black/40 border border-white/10 backdrop-blur-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] pointer-events-auto w-max mx-auto"
            >
              {DOCK_APPS.map((app) => (
                <DockItem
                  key={app.id}
                  mouseX={mouseX}
                  href={app.url}
                  title={typeof app.title === 'string' ? app.title : app.title[language] || app.title.ru}
                >
                  {app.icon}
                </DockItem>
              ))}
              <div className="w-[1px] h-8 sm:h-10 bg-white/10 mx-1 sm:mx-2 self-center shrink-0" />
              <DockItem mouseX={mouseX} onClick={() => setIsLaunchOpen(true)} title={t.launchpad}>
                 <LaunchpadIcon />
              </DockItem>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
}

const VideoCard = ({ icon, title, isLive, src }) => (
  <div className="p-1.5 sm:p-2 rounded-[1.5rem] sm:rounded-[2.5rem] bg-white/5 border border-white/5 group hover:bg-white/[0.08] hover:border-white/10 transition-all duration-700 flex flex-col min-h-[200px] sm:min-h-[350px]">
    <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-3 sm:py-4">
      <div className="p-1.5 sm:p-2 rounded-lg bg-black/20 text-white/50 group-hover:text-red-500 transition-colors">
        {icon}
      </div>
      <span className="text-[9px] sm:text-[11px] font-black tracking-[0.1em] sm:tracking-[0.2em] uppercase opacity-60 line-clamp-1">{title}</span>
      {isLive && (
        <div className="ml-auto flex items-center gap-1.5 sm:gap-2 bg-red-500/10 px-2 sm:px-3 py-1 rounded-full shrink-0">
          <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2">
            <span className="animate-ping absolute h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-red-500"></span>
          </span>
          <span className="text-red-500 text-[8px] sm:text-[10px] font-black tracking-tighter">LIVE</span>
        </div>
      )}
    </div>
    <div className="flex-1 w-full rounded-[1.2rem] sm:rounded-[1.8rem] overflow-hidden bg-black/40 border border-white/5 relative shadow-inner">
      <iframe src={src} className="absolute inset-0 w-full h-full opacity-80 group-hover:opacity-100 transition-opacity" allowFullScreen />
    </div>
  </div>
);

const GlassCard = ({ icon, title, desc, btnText }) => (
  <div className="p-5 sm:p-6 rounded-[1.5rem] sm:rounded-[2rem] bg-white/5 border border-white/5 backdrop-blur-md flex flex-col justify-between group hover:bg-white/[0.07] hover:border-white/15 transition-all duration-500 h-full">
    <div>
      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/5 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-500">
        {icon}
      </div>
      <h3 className="text-sm sm:text-md font-bold mb-1.5 sm:mb-2 uppercase tracking-tight">{title}</h3>
      <p className="text-[11px] sm:text-xs text-white/40 leading-relaxed mb-4 sm:mb-6">{desc}</p>
    </div>
    <button className="w-fit inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-white/5 border border-white/10 text-[11px] sm:text-xs font-bold hover:bg-white hover:text-black transition-all active:scale-95 mt-auto">
       {btnText}
    </button>
  </div>
);