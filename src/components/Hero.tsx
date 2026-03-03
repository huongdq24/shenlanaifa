
'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/hooks/use-translation';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ChevronRight, Cpu, ShieldCheck, Factory } from 'lucide-react';

export function Hero() {
  const { t } = useTranslation();
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-main');

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-white dark:from-slate-950 dark:to-slate-900 py-20 lg:py-32">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2 pointer-events-none"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="space-y-4">
              <span className="text-primary font-bold tracking-[0.3em] uppercase text-sm block">{t.hero.subtitle}</span>
              <h1 className="text-4xl lg:text-6xl font-black text-slate-900 dark:text-white leading-[1.1]">
                {t.hero.title} <br/>
                <span className="text-primary">{t.hero.highlight}</span>
              </h1>
              <p className="text-lg text-muted-foreground border-l-4 border-secondary pl-4 max-w-xl">
                {t.hero.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button className="h-14 px-8 rounded-full text-lg font-bold gap-2 group shadow-xl">
                {t.hero.ctaPrimary} <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" className="h-14 px-8 rounded-full text-lg font-bold shadow-sm">
                {t.hero.ctaSecondary}
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 max-w-lg">
              <div className="text-center group">
                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-lg shadow-md flex items-center justify-center mx-auto mb-2 text-primary group-hover:scale-110 transition-transform">
                  <Cpu className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase text-muted-foreground">{t.common.autoElectronics}</span>
              </div>
              <div className="text-center group">
                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-lg shadow-md flex items-center justify-center mx-auto mb-2 text-primary group-hover:scale-110 transition-transform">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase text-muted-foreground">{t.common.defense}</span>
              </div>
              <div className="text-center group">
                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-lg shadow-md flex items-center justify-center mx-auto mb-2 text-primary group-hover:scale-110 transition-transform">
                  <Factory className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold uppercase text-muted-foreground">{t.common.telecom}</span>
              </div>
            </div>
          </div>

          <div className="flex-1 relative animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
            <div className="relative w-full aspect-square max-w-[500px] mx-auto">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full opacity-50"></div>
              {heroImg && (
                <div className="relative z-10 w-full h-full rounded-3xl overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800">
                  <Image 
                    src={heroImg.imageUrl} 
                    alt={heroImg.description} 
                    fill 
                    className="object-cover"
                    data-ai-hint={heroImg.imageHint}
                  />
                </div>
              )}
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl z-20 border-l-4 border-primary">
                <p className="text-xs font-black text-primary uppercase mb-1">{t.hero.topQuality}</p>
                <p className="text-xl font-bold leading-tight">{t.hero.isoCert}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
