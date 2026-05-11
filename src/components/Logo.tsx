import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "", size = 40, showText = true }) => {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 400 400" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-2xl"
      >
        {/* Exterior Eye/Swoosh Shape - Yellow */}
        <path 
          d="M380 200C380 260 300 320 200 320C100 320 20 260 20 200C20 140 100 80 200 80C300 80 380 140 380 200Z" 
          stroke="#FFB114" 
          strokeWidth="12"
          className="opacity-20"
        />
        
        {/* Main Yellow Swoosh (Top) */}
        <path 
          d="M40 200C40 120 120 40 250 40C320 40 380 80 380 120C380 160 320 200 250 200L150 200" 
          stroke="#FFB114" 
          strokeWidth="25" 
          strokeLinecap="round"
        />
        
        {/* Main Yellow Swoosh (Bottom) */}
        <path 
          d="M360 200C360 280 280 360 150 360C80 360 20 320 20 280C20 240 80 200 150 200L250 200" 
          stroke="#FFB114" 
          strokeWidth="25" 
          strokeLinecap="round"
        />

        {/* Inner Circle / Pupil area */}
        <circle cx="200" cy="200" r="85" fill="white" fillOpacity="0.05" />
        <circle cx="200" cy="200" r="80" stroke="#00338D" strokeWidth="4" />

        {/* Lion Profile - Blue/Navy */}
        <g transform="translate(140, 140) scale(1.2)">
          <path 
            d="M50 10C30 10 10 30 10 60C10 90 30 110 50 110C70 110 90 90 90 60C90 30 70 10 50 10ZM50 20C65 20 78 30 80 45C75 40 65 38 55 40C50 35 40 35 35 40C30 35 20 35 15 40C18 30 32 20 50 20ZM25 55C25 50 30 45 35 45C40 45 45 50 45 55C45 60 40 65 35 65C30 65 25 60 25 55ZM75 55C75 50 70 45 65 45C60 45 55 50 55 55C55 60 60 65 65 65C70 65 75 60 75 55ZM50 100C40 100 30 95 25 85C35 90 45 90 50 85C55 90 65 90 75 85C70 95 60 100 50 100Z" 
            fill="#00338D"
          />
          {/* Detailed Mane Stylization */}
          <path d="M20 70C15 75 12 85 15 95" stroke="#00338D" strokeWidth="3" strokeLinecap="round"/>
          <path d="M80 70C85 75 88 85 85 95" stroke="#00338D" strokeWidth="3" strokeLinecap="round"/>
        </g>
        
        {/* Accent Colors (Green and Orange from Sri Lanka Flag) */}
        <path d="M340 120L360 100" stroke="#005f4e" strokeWidth="8" strokeLinecap="round" />
        <path d="M340 280L360 300" stroke="#f7941d" strokeWidth="8" strokeLinecap="round" />
      </svg>
      
      {showText && (
        <div className="mt-2 text-center">
          <span className="block text-white/40 font-bold text-[8px] tracking-[0.4em] uppercase leading-none mb-2">
            Lions Club Of Kurunegala
          </span>
          <span className="block text-white font-black tracking-tighter text-xl leading-none italic font-serif">
            APEX <span className="text-lions-gold">ROAR</span>
          </span>
          <span className="block text-white/30 font-bold text-[8px] tracking-[0.4em] uppercase leading-none mt-2">
            District 306 B1 • Sri Lanka
          </span>
        </div>
      )}
    </div>
  );
};
