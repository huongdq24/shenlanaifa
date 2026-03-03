'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/hooks/use-translation';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Car, Home, Shield, Router } from 'lucide-react';

export function Hero() {
  const { t } = useTranslation();
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-main');

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900 py-12 lg:py-24">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-100/50 dark:bg-white/5 skew-x-12 transform origin-top-right -z-0 hidden lg:block"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-6 text-center lg:text-left animate-in fade-in slide-in-from-left-8 duration-700">
            <h2 className="text-xl md:text-2xl font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">{t.hero.subtitle}</h2>
            <h1 className="text-3xl md:text-5xl font-extrabold text-primary leading-tight">
              {t.hero.title} <br/>
              <span className="text-slate-800 dark:text-white">{t.hero.highlight}</span>
            </h1>
            <p className="text-base md:text-lg text-gray-600 dark:text-gray-300 max-w-xl mx-auto lg:mx-0 border-l-4 border-secondary pl-4 text-justify md:text-left">
              {t.hero.description}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 max-w-lg mx-auto lg:mx-0">
              <div className="flex flex-col items-center text-center group cursor-pointer">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center bg-white dark:bg-slate-800 group-hover:border-primary group-hover:text-primary transition-all duration-300 shadow-sm">
                  <Car className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <span className="text-[10px] mt-2 font-bold uppercase text-slate-600 dark:text-slate-400">
                  {t.applications.auto}
                </span>
              </div>
              <div className="flex flex-col items-center text-center group cursor-pointer">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center bg-white dark:bg-slate-800 group-hover:border-primary group-hover:text-primary transition-all duration-300 shadow-sm">
                  <Home className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <span className="text-[10px] mt-2 font-bold uppercase text-slate-600 dark:text-slate-400">
                  {t.common.homeAppliances}
                </span>
              </div>
              <div className="flex flex-col items-center text-center group cursor-pointer">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center bg-white dark:bg-slate-800 group-hover:border-primary group-hover:text-primary transition-all duration-300 shadow-sm">
                  <Shield className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <span className="text-[10px] mt-2 font-bold uppercase text-slate-600 dark:text-slate-400">
                  {t.common.defense}
                </span>
              </div>
              <div className="flex flex-col items-center text-center group cursor-pointer">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-gray-200 dark:border-gray-700 flex items-center justify-center bg-white dark:bg-slate-800 group-hover:border-primary group-hover:text-primary transition-all duration-300 shadow-sm">
                  <Router className="w-6 h-6 md:w-8 md:h-8" />
                </div>
                <span className="text-[10px] mt-2 font-bold uppercase text-slate-600 dark:text-slate-400">
                  {t.common.telecom}
                </span>
              </div>
            </div>
          </div>

          <div className="flex-1 relative animate-in fade-in slide-in-from-right-8 duration-700 delay-200 w-full">
            <div className="relative w-full aspect-square max-w-sm md:max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-green-100 to-transparent dark:from-green-900/30 rounded-full opacity-50 blur-3xl"></div>
              {heroImg && (
                <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden drop-shadow-2xl">
                  <Image 
                    src={heroImg.imageUrl} 
                    alt={heroImg.description} 
                    fill 
                    className="object-contain"
                    data-ai-hint={heroImg.imageHint}
                  />
                </div>
              )}
              <div className="absolute bottom-2 right-2 md:bottom-0 md:right-0 bg-white dark:bg-slate-800 p-3 md:p-4 rounded-xl shadow-lg border-l-4 border-primary z-20 max-w-[150px] md:max-w-[200px] animate-pulse">
                <p className="text-xs md:text-sm font-bold text-primary">{t.hero.topQuality}</p>
                <p className="text-[10px] md:text-xs text-muted-foreground">{t.hero.isoCert}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
