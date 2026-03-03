'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/hooks/use-translation';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Cpu, Zap, Activity, CheckCircle2 } from 'lucide-react';

export function InnovationSection() {
  const { t } = useTranslation();
  const aiImg = PlaceHolderImages.find(img => img.id === 'ai-innovation');

  return (
    <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-secondary text-sm font-bold tracking-widest uppercase">
              <Cpu className="w-4 h-4" />
              <span>{t.innovation.title}</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight">
              {t.innovation.subtitle}
            </h2>
            
            <p className="text-lg text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {t.innovation.desc}
            </p>

            <ul className="space-y-4 max-w-md mx-auto lg:mx-0">
              {[t.innovation.feature1, t.innovation.feature2, t.innovation.feature3].map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 p-4 bg-white/5 rounded-xl border border-white/10 hover:border-primary/50 transition-colors group">
                  <CheckCircle2 className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-gray-200">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20">
              {aiImg && (
                <Image 
                  src={aiImg.imageUrl} 
                  alt={aiImg.description} 
                  fill 
                  className="object-cover"
                  data-ai-hint={aiImg.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
              <div className="absolute bottom-6 left-6 flex items-center gap-4">
                <div className="p-3 bg-primary rounded-lg text-white">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-bold text-secondary uppercase tracking-widest">AI Visualization</div>
                  <div className="text-sm font-medium">Smart Coating Matrix v2.0</div>
                </div>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-white/5 backdrop-blur-md rounded-2xl border border-white/20 flex flex-col items-center justify-center text-center p-2 hidden sm:flex">
              <Activity className="w-8 h-8 text-secondary mb-2" />
              <div className="text-[10px] font-bold uppercase">Real-time Analysis</div>
              <div className="text-xl font-black text-primary">99.9%</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
