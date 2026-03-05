'use client';

import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ScrollToProgress() {
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      
      setProgress(scrollPercent);
      setIsVisible(scrollTop > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Circumference of the circle (2 * PI * R) where R = 22
  const circumference = 2 * Math.PI * 22;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div
      className={cn(
        "fixed bottom-8 right-8 z-[60] transition-all duration-500 ease-in-out transform",
        isVisible ? "translate-y-0 opacity-100 scale-100" : "translate-y-10 opacity-0 scale-50 pointer-events-none"
      )}
    >
      <button
        onClick={scrollToTop}
        className="relative flex items-center justify-center w-14 h-14 bg-white dark:bg-slate-800 rounded-full shadow-2xl hover:scale-110 transition-transform group border border-slate-100 dark:border-slate-700"
        aria-label="Back to Top"
        suppressHydrationWarning
      >
        {/* Progress Circle (Water filling effect) */}
        <svg className="w-full h-full transform -rotate-90 absolute">
          <circle
            cx="28"
            cy="28"
            r="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="text-slate-100 dark:text-slate-800/50"
          />
          <circle
            cx="28"
            cy="28"
            r="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray={circumference}
            style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.1s ease-out' }}
            strokeLinecap="round"
            className="text-primary"
          />
        </svg>
        
        {/* Arrow Icon */}
        <div className="relative z-10 text-primary group-hover:-translate-y-1 transition-transform">
          <ChevronUp className="w-7 h-7" />
        </div>
        
        {/* Tooltip Percentage */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
          {Math.round(progress)}%
        </div>
      </button>
    </div>
  );
}
