import React from 'react';

interface AesopLogoProps {
  className?: string;
  color?: string;
  bgColor?: string;
}

export const AesopLogo: React.FC<AesopLogoProps> = ({ 
  className = "", 
  color = "currentColor", 
  bgColor = "white" 
}) => {
  return (
    <div className={`flex items-center gap-3 md:gap-4 ${className}`} style={{ color }}>
      {/* Abstract Mark (이솝) */}
      <svg 
        width="48" 
        height="56" 
        viewBox="0 0 48 56" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg" 
        className="shrink-0 w-10 h-12 md:w-12 md:h-14"
      >
        {/* ㅇ */}
        <circle cx="8" cy="14" r="3.5" stroke="currentColor" strokeWidth="2"/>
        {/* ㅣ */}
        <line x1="16" y1="8" x2="16" y2="20" stroke="currentColor" strokeWidth="2"/>
        {/* Rectangle */}
        <rect x="22" y="8" width="20" height="26" fill="currentColor"/>
        {/* 소 (cutout/white) */}
        <path d="M26 18 L32 24 L38 18" stroke={bgColor} strokeWidth="2" fill="none" strokeLinecap="round"/>
        <line x1="32" y1="24" x2="32" y2="30" stroke={bgColor} strokeWidth="2" strokeLinecap="round"/>
        {/* ㅂ */}
        <path d="M24 38 L24 48 L40 48 L40 38" stroke="currentColor" strokeWidth="2" fill="none"/>
        <line x1="24" y1="43" x2="40" y2="43" stroke="currentColor" strokeWidth="2"/>
        <line x1="29" y1="38" x2="29" y2="48" stroke="currentColor" strokeWidth="2"/>
        <line x1="35" y1="38" x2="35" y2="48" stroke="currentColor" strokeWidth="2"/>
      </svg>
      
      {/* Text Part */}
      <div className="flex flex-col justify-center">
        <div className="flex items-baseline">
          <span className="text-3xl md:text-4xl font-medium tracking-tight" style={{ fontFamily: 'sans-serif' }}>Aesop</span>
          <span className="text-xs md:text-sm font-bold ml-1 tracking-wider" style={{ fontFamily: 'sans-serif' }}>Design</span>
        </div>
        <span className="text-[0.55rem] md:text-[0.65rem] tracking-[0.4em] mt-1 uppercase font-semibold text-left" style={{ fontFamily: 'sans-serif' }}>
          Aesop Interior
        </span>
      </div>
    </div>
  );
};
