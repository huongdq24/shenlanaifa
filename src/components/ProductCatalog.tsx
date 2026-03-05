'use client';

import React from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function ProductCatalog() {
  const { t } = useTranslation();
  
  const certificateImages = [
    "https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772594522/Layer_3_mcsxzo.png",
    "https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772594522/Layer_2_czly3h.png",
    "https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772594522/Layer_5_zxvbvo.png",
    "https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772594522/Layer_4_aghmmq.png"
  ];

  const products = [
    { id: 'uv', data: t.products.uv },
    { id: 'pu', data: t.products.pu },
    { id: 'silicone', data: t.products.silicone },
    { id: 'acrylic', data: t.products.acrylic }
  ];

  // Logic to split the title for coloring if needed
  const titleParts = t.about.title.split(' ');
  const firstTitlePart = titleParts.slice(0, 2).join(' ');
  const secondTitlePart = titleParts.slice(2).join(' ');

  return (
    <section id="products" className="py-16 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Product List */}
          <div className="lg:col-span-5 space-y-10">
            {products.map((p, idx) => (
              <div 
                key={p.id} 
                className="group cursor-default is-visible:animate-in is-visible:fade-in is-visible:slide-in-from-left-8 duration-700 fill-mode-both"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 uppercase mb-1 group-hover:text-primary transition-colors duration-300">
                  {p.data.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-2 font-mono group-hover:text-secondary transition-colors duration-300">
                  {p.data.code}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed text-justify group-hover:text-slate-900 dark:group-hover:text-white transition-colors duration-300">
                  {p.data.desc}
                </p>
                <div className="h-0.5 w-12 bg-secondary mt-4 group-hover:w-full transition-all duration-700 ease-in-out"></div>
              </div>
            ))}
          </div>

          {/* Company Intro & Stats */}
          <div className="lg:col-span-7 is-visible:animate-in is-visible:fade-in is-visible:slide-in-from-right-8 duration-1000 fill-mode-both">
            <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-8 shadow-sm h-full border border-slate-100 dark:border-slate-800 hover:shadow-xl transition-shadow duration-500">
              
              {/* Main Title Section */}
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-black uppercase mb-2">
                  <span className="text-primary">{firstTitlePart}</span> <span className="text-slate-800 dark:text-white">{secondTitlePart}</span>
                </h2>
                <p className="text-gray-600 dark:text-gray-300 font-medium italic">{t.about.motto}</p>
              </div>

              {/* Subtitle (Green) */}
              <h3 className="text-lg md:text-xl font-bold text-primary mb-6 text-justify md:text-left">
                {t.about.sectionSubtitle}
              </h3>
              
              <div className="flex flex-col md:flex-row gap-8">
                {/* Text Content */}
                <div className="flex-1 text-sm md:text-base text-gray-600 dark:text-gray-300 leading-relaxed space-y-4 text-justify">
                  <p>{t.about.content1}</p>
                  <p>{t.about.content2}</p>
                  <p>{t.about.content3}</p>
                </div>
                
                {/* Stats Vertical Green Box */}
                <div className="md:w-56 bg-primary rounded-lg overflow-hidden flex flex-col shadow-2xl">
                  {[
                    { val: '10+', label: t.common.certificates },
                    { val: '100+', label: t.applications.title },
                    { val: '1000+', label: t.common.customers }
                  ].map((stat, i) => (
                    <div 
                      key={i} 
                      className={`flex-1 flex flex-col items-center justify-center p-6 text-center border-white/10 ${i !== 2 ? 'border-b' : ''}`}
                    >
                      <div className="text-4xl font-black text-white mb-2">{stat.val}</div>
                      <div className="text-[11px] md:text-xs text-white/90 uppercase font-bold tracking-wider leading-tight">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certificates Preview */}
              <div className="mt-8 grid grid-cols-4 gap-4">
                {certificateImages.map((url, i) => (
                  <div 
                    key={i} 
                    className="bg-white dark:bg-slate-800 p-2 shadow-md border border-gray-200 dark:border-gray-700 aspect-[3/4] relative overflow-hidden group/cert is-visible:animate-in is-visible:fade-in is-visible:zoom-in duration-500"
                    style={{ animationDelay: `${1200 + (i + 1) * 100}ms` }}
                  >
                    <Image 
                      src={url} 
                      alt={`Certificate ${i + 1}`} 
                      fill 
                      className="object-contain p-2 group-hover/cert:scale-110 transition-transform duration-1000" 
                      data-ai-hint="certificate"
                    />
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover/cert:opacity-100 transition-opacity duration-300"></div>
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
