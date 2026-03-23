export const Logo7NB = () => (
  <svg 
    viewBox="0 0 420 160" 
    className="w-full h-auto max-w-[320px] md:max-w-[480px]" 
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="7NB Logo"
    role="img"
  >
    <text 
      x="50%" 
      y="50%" 
      textAnchor="middle" 
      dy=".35em" 
      style={{ 
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"', 
        fontWeight: '900', 
        fontSize: '155px', 
        /* Заменяем em на px для кроссбраузерной стабильности */
        letterSpacing: '-14px',
        userSelect: 'none',
        WebkitFontSmoothing: 'antialiased'
      }}
    >
      {/* Заменяем em на px в dx */}
      <tspan dx="-1.5px">7</tspan>
      <tspan dx="2.3px">NB</tspan>
    </text>
  </svg>
);

export const LaunchpadIcon = () => (
  <div className="grid grid-cols-3 gap-[2px] w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity">
    {[...Array(9)].map((_, i) => (
      <div key={i} className={`rounded-[1px] ${i % 2 === 0 ? 'bg-white' : 'bg-white/40'} group-hover:bg-white transition-colors duration-300`} />
    ))}
  </div>
);