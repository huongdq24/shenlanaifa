'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Car, Cpu, Settings, Radio } from 'lucide-react';

export function Hero() {
  const { t } = useTranslation();
  const pcBanner = "https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589424/banner01_ba82po.jpg";
  const mobileBanner = "https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589422/2_oeoyoj.jpg";

  const appIcons = [
    { icon: <Car />, label: t.applications.auto, labelEn: t.applications.autoEn },
    { icon: <Cpu />, label: t.applications.home, labelEn: t.applications.homeEn },
    { icon: <Settings />, label: t.applications.defense, labelEn: t.applications.defenseEn },
    { icon: <Radio />, label: t.applications.telecom, labelEn: t.applications.telecomEn },
  ];

  return (
    <section className="relative w-full overflow-hidden" suppressHydrationWarning>
      {/* Background Images with responsive control */}
      <div className="relative w-full h-[750px] md:h-[700px] lg:h-[800px]">
        {/* PC Banner */}
        <div className="hidden md:block absolute inset-0 animate-in fade-in duration-1000">
          <Image 
            src={pcBanner} 
            alt="Shenlanaifa Industrial Coating" 
            fill 
            className="object-cover object-right lg:object-center"
            priority
          />
        </div>
        {/* Mobile Banner */}
        <div className="block md:hidden absolute inset-0 animate-in fade-in duration-1000">
          <Image 
            src={mobileBanner} 
            alt="Shenlanaifa Industrial Coating Mobile" 
            fill 
            className="object-cover object-bottom"
            priority
          />
          {/* Greyish overlay for mobile */}
          <div className="absolute inset-0 bg-slate-900/40 md:hidden" />
        </div>

        {/* Overlay Content */}
        <div className="absolute inset-0 flex items-start md:items-center pt-10 md:pt-0">
          <div className="container mx-auto px-6 h-full flex flex-col justify-start md:justify-center">
            <div className="max-w-3xl space-y-4 md:space-y-6">
              <div className="space-y-2">
                <h3 className="text-sm md:text-xl font-bold text-white md:text-slate-800 tracking-tight uppercase drop-shadow-md md:drop-shadow-none animate-in fade-in slide-in-from-bottom-4 duration-1000 fill-mode-both">
                  {t.hero.line1}
                </h3>
                <h4 className="text-md md:text-2xl font-bold text-white/90 md:text-slate-700 uppercase drop-shadow-md md:drop-shadow-none animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200 fill-mode-both">
                  {t.hero.line2}
                </h4>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-secondary md:text-primary leading-tight uppercase drop-shadow-lg md:drop-shadow-none animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-400 fill-mode-both">
                  {t.hero.line3}
                </h1>
                <p className="text-sm md:text-xl font-bold text-white/80 md:text-slate-600 uppercase tracking-widest drop-shadow-md md:drop-shadow-none animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-600 fill-mode-both">
                  {t.hero.line4}
                </p>
              </div>

              {/* Industry Icons Grid (2x2 on Mobile, 4x1 on Desktop) */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 pt-8 max-w-sm md:max-w-none animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-800 fill-mode-both">
                {appIcons.map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center text-center group">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl border-2 border-white/40 md:border-slate-300 bg-white/10 md:bg-white/80 backdrop-blur-md flex items-center justify-center text-white md:text-slate-700 group-hover:border-primary group-hover:text-primary group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                      {React.cloneElement(item.icon as React.ReactElement, { className: "w-7 h-7 md:w-10 md:h-10" })}
                    </div>
                    <div className="mt-3 flex flex-col gap-0.5">
                      <span className="text-[10px] md:text-xs font-bold text-white md:text-slate-800 uppercase leading-none drop-shadow-sm group-hover:text-primary transition-colors">
                        {item.label}
                      </span>
                      <span className="text-[8px] md:text-[10px] text-white/60 md:text-slate-500 font-medium leading-none uppercase italic">
                        {item.labelEn}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
