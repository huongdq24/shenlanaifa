'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Car, Cpu, Settings, Radio, Play } from 'lucide-react';

export function Hero() {
  const { t } = useTranslation();
  const pcBanner = "https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772543630/Gemini_Generated_Image_udvc5rudvc5rudvc_pprp58.png";
  const mobileBanner = "https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772547302/Gemini_Generated_Image_q04j32q04j32q04j_a5klrw.png";
  const videoUrl = "https://youtu.be/zCsE8Cz4RjI?t=102";

  const appIcons = [
    { icon: <Car />, label: t.applications.auto, labelEn: t.applications.autoEn },
    { icon: <Cpu />, label: t.applications.home, labelEn: t.applications.homeEn },
    { icon: <Settings />, label: t.applications.defense, labelEn: t.applications.defenseEn },
    { icon: <Radio />, label: t.applications.telecom, labelEn: t.applications.telecomEn },
  ];

  return (
    <section className="relative w-full overflow-hidden" suppressHydrationWarning>
      {/* Background Images with responsive control */}
      <div className="relative w-full h-[600px] md:h-[700px] lg:h-[800px]">
        {/* PC Banner */}
        <div className="hidden md:block absolute inset-0">
          <Image 
            src={pcBanner} 
            alt="Shenlanaifa Industrial Coating" 
            fill 
            className="object-cover object-right lg:object-center"
            priority
          />
        </div>
        {/* Mobile Banner */}
        <div className="block md:hidden absolute inset-0">
          <Image 
            src={mobileBanner} 
            alt="Shenlanaifa Industrial Coating Mobile" 
            fill 
            className="object-cover object-center"
            priority
          />
          {/* Subtle overlay for mobile to improve text contrast */}
          <div className="absolute inset-0 bg-black/30 md:hidden" />
        </div>

        {/* Overlay Content */}
        <div className="absolute inset-0 md:bg-transparent flex items-center">
          <div className="container mx-auto px-4 h-full flex items-center">
            <div className="max-w-3xl space-y-4 md:space-y-6 animate-in fade-in slide-in-from-left-10 duration-1000">
              <div className="space-y-1">
                <h3 className="text-sm md:text-xl font-bold text-white md:text-slate-800 tracking-tight uppercase drop-shadow-md md:drop-shadow-none">
                  {t.hero.line1}
                </h3>
                <h4 className="text-md md:text-2xl font-bold text-white/90 md:text-slate-700 uppercase drop-shadow-md md:drop-shadow-none">
                  {t.hero.line2}
                </h4>
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-secondary md:text-primary leading-tight uppercase drop-shadow-lg md:drop-shadow-none">
                  {t.hero.line3}
                </h1>
                <p className="text-sm md:text-xl font-bold text-white/80 md:text-slate-600 uppercase tracking-widest drop-shadow-md md:drop-shadow-none">
                  {t.hero.line4}
                </p>
              </div>

              {/* Industry Icons Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pt-6">
                {appIcons.map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center text-center group">
                    <div className="w-14 h-14 md:w-20 md:h-20 rounded-xl border-2 border-white/30 md:border-slate-300 bg-white/20 md:bg-white/80 backdrop-blur-md flex items-center justify-center text-white md:text-slate-700 group-hover:border-primary group-hover:text-primary transition-all duration-300 shadow-sm">
                      {React.cloneElement(item.icon as React.ReactElement, { className: "w-6 h-6 md:w-10 md:h-10" })}
                    </div>
                    <div className="mt-2 flex flex-col gap-0.5">
                      <span className="text-[10px] md:text-xs font-bold text-white md:text-slate-800 uppercase leading-none drop-shadow-sm">
                        {item.label}
                      </span>
                      <span className="text-[8px] md:text-[10px] text-white/70 md:text-slate-500 font-medium leading-none uppercase italic drop-shadow-sm">
                        {item.labelEn}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-12 px-10 rounded-full shadow-xl transition-all hover:scale-105" asChild suppressHydrationWarning>
                  <a href="#products">{t.hero.ctaPrimary}</a>
                </Button>
                <Button size="lg" variant="outline" className="bg-white/20 backdrop-blur-md border-white text-white md:bg-white/50 md:border-primary md:text-primary hover:bg-primary/10 font-bold h-12 px-10 rounded-full shadow-md gap-2 transition-all hover:scale-105" asChild suppressHydrationWarning>
                  <a href={videoUrl} target="_blank" rel="noopener noreferrer">
                    <Play className="w-4 h-4 fill-current" />
                    {t.hero.ctaSecondary}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
