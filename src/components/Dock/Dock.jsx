import { useRef } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

export function DockItem({ mouseX, children, onClick, href, title }) {
  const ref = useRef(null);
  
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-80, 0, 80], [44, 60, 44]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 180, damping: 15 });

  const content = (
    <motion.div
      ref={ref}
      style={{ width, height: width }}
      className="relative flex items-center justify-center rounded-xl bg-white/10 border border-white/10 backdrop-blur-3xl cursor-pointer hover:bg-white/20 transition-colors group mb-2 origin-bottom"
      onClick={onClick}
    >
      <div className="text-white group-hover:scale-110 transition-transform duration-200">
        {children}
      </div>
      {title && (
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/90 text-white text-[10px] rounded border border-white/10 opacity-0 group-hover:opacity-100 pointer-events-none z-50 whitespace-nowrap">
          {title}
        </div>
      )}
    </motion.div>
  );

  return href ? <a href={href} target="_blank" rel="noopener noreferrer">{content}</a> : content;
}