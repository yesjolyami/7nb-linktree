import { useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { Terminal, Activity, Twitch, Youtube } from 'lucide-react';

import { DOCK_APPS } from './constants/navigation';
import { useTime } from './hooks/useTime';
import { Logo7NB, LaunchpadIcon } from './components/UI/Icons';
import { DockItem } from './components/Dock/Dock';
import { Launchpad } from './components/Launchpad/Launchpad';

export default function App() {
  const mouseX = useMotionValue(Infinity);
  const [isLaunchOpen, setIsLaunchOpen] = useState(false);
  const time = useTime();

  return (
    <div className="min-h-screen w-full bg-[#000] text-white font-sans overflow-x-hidden">
      <Launchpad isOpen={isLaunchOpen} onClose={() => setIsLaunchOpen(false)} />
      
      <div className="fixed inset-0 pointer-events-none opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />

      <header className="fixed top-0 w-full z-40 px-6 py-1.5 flex justify-between items-center text-[10px] font-bold text-white/30 bg-black/40 backdrop-blur-md border-b border-white/5">
        <div className="flex gap-4"><span>7NB OS</span><span className="opacity-40">SYSTEM RUNNING</span></div>
        <div className="flex gap-4">
          <span>{time.toLocaleDateString()}</span>
          <span>{time.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-5xl mx-auto px-4 pt-28 pb-40 flex flex-col items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center mb-16 select-none w-full">
   <Logo7NB />
          <div className="mt-4 px-6 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-black tracking-[0.3em] uppercase text-white/40">
            Social Media Experiment
          </div>
        </motion.div>

        <div className="w-full grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2 p-8 rounded-[2.5rem] bg-white/5 border border-white/5 backdrop-blur-2xl">
            <div className="flex items-center gap-2 mb-4 text-white/20"><Terminal size={14}/><span className="text-[9px] font-black tracking-[0.2em] uppercase">Status: Online</span></div>
            <h2 className="text-3xl font-black mb-3 tracking-tight italic">ПАНДОРА ИНТЕРНЕТА</h2>
            <p className="text-white/40 text-xs leading-relaxed font-medium uppercase tracking-widest">Синхронизация 20+ платформ. Тотальное присутствие.</p>
          </div>

          <div className="md:col-span-1 rounded-[2.5rem] bg-white/5 border border-white/5 flex flex-col items-center justify-center p-6 hover:bg-white/10 transition-all">
            <div className="text-4xl font-black tabular-nums">{time.getHours()}:{time.getMinutes().toString().padStart(2, '0')}</div>
            <div className="text-[9px] font-bold text-white/20 mt-2 uppercase tracking-[0.2em]">Live Feed</div>
          </div>

          <div className="md:col-span-1 rounded-[2.5rem] bg-white/5 border border-white/5 p-8 flex flex-col justify-between hover:bg-white/10 transition-all">
            <Activity className="text-white/20" size={28} />
            <div>
              <div className="text-4xl font-black">24</div>
              <div className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em]">Active Nodes</div>
            </div>
          </div>

          <VideoCard icon={<Twitch size={16} className="text-[#9146FF]" />} title="Twitch Stream" isLive src="https://player.twitch.tv/?channel=7nblife&parent=localhost" />
          <VideoCard icon={<Youtube size={16} className="text-[#FF0000]" />} title="Latest Upload" src="https://www.youtube.com/embed/AL72mrGajio" />
        </div>
      </main>

      <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none px-4">
        <motion.div 
          onMouseMove={(e) => mouseX.set(e.pageX)} 
          onMouseLeave={() => mouseX.set(Infinity)} 
          className="flex items-end gap-2 px-3 py-2 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-3xl shadow-2xl pointer-events-auto"
        >
          {DOCK_APPS.map((app) => (
            <DockItem key={app.id} mouseX={mouseX} href={app.url} title={app.title}>
              {app.icon}
            </DockItem>
          ))}
          <div className="w-[1px] h-8 bg-white/10 mx-1 mb-2 self-end" />
          <DockItem mouseX={mouseX} onClick={() => setIsLaunchOpen(true)} title="Launchpad">
             <LaunchpadIcon />
          </DockItem>
        </motion.div>
      </div>
    </div>
  );
}

const VideoCard = ({ icon, title, isLive, src }) => (
  <div className="md:col-span-2 p-3 rounded-[2.5rem] bg-white/5 border border-white/5 group hover:bg-white/10 transition-all flex flex-col min-h-[300px]">
    <div className="flex items-center gap-2 px-4 pt-3 pb-3 text-white/30">
      {icon}
      <span className="text-[10px] font-black tracking-[0.2em] uppercase">{title}</span>
      {isLive && (
        <div className="ml-auto flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="text-red-500 text-[10px] font-bold tracking-wider">LIVE</span>
        </div>
      )}
    </div>
    <div className="flex-1 w-full rounded-[1.8rem] overflow-hidden bg-black/50 border border-white/5 relative">
      <iframe src={src} className="absolute inset-0 w-full h-full" allowFullScreen />
    </div>
  </div>
);