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

  // Robust title handling for multi-language display
  const sectionTitle = t.about.sectionSubtitle;
  let firstPart = sectionTitle;
  let remainingParts = '';

  // Only split if there are actual spaces (works for VI, EN)
  if (sectionTitle.includes(' ')) {
    const subtitleParts = sectionTitle.split(' ');
    firstPart = subtitleParts[0];
    remainingParts = subtitleParts.slice(1).join(' ');
  }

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
              <div className="flex items-center gap-4 mb-6">
                <div className="h-10 w-1 bg-primary rounded-full is-visible:animate-in is-visible:slide-in-from-top duration-1000"></div>
                <div>
                  <h2 className="text-3xl font-bold uppercase text-slate-800 dark:text-white">
                    {firstPart} {remainingParts && <span className="text-primary">{remainingParts}</span>}
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 italic mt-1 font-medium">{t.about.motto}</p>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-primary mb-4 is-visible:animate-in is-visible:fade-in duration-700 delay-300">{t.about.title}</h3>
              
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 text-sm text-gray-600 dark:text-gray-300 leading-relaxed space-y-4 text-justify is-visible:animate-in is-visible:fade-in duration-700 delay-500">
                  <p>{t.about.content1}</p>
                  <p>{t.about.content2}</p>
                  <p className="font-medium text-primary">{t.contact.brandDesc}</p>
                </div>
                
                <div className="md:w-48 flex flex-col gap-4">
                  {[
                    { val: '10+', label: t.common.certificates },
                    { val: '100+', label: t.applications.title },
                    { val: '1000+', label: t.common.customers }
                  ].map((stat, i) => (
                    <div 
                      key={i} 
                      className="bg-primary text-white p-4 rounded text-center shadow-lg hover:-translate-y-2 hover:bg-primary/90 transition-all duration-500 is-visible:animate-in is-visible:zoom-in-50 duration-500"
                      style={{ animationDelay: `${700 + i * 150}ms` }}
                    >
                      <div className="text-3xl font-black mb-1">{stat.val}</div>
                      <div className="text-[10px] uppercase font-bold tracking-wider opacity-90">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certificates Preview */}
              <div className="mt-8 grid grid-cols-4 gap-2">
                {certificateImages.map((url, i) => (
                  <div 
                    key={i} 
                    className="bg-white dark:bg-slate-800 p-1 shadow-md border border-gray-200 dark:border-gray-700 aspect-[3/4] relative overflow-hidden group/cert is-visible:animate-in is-visible:fade-in is-visible:zoom-in duration-500"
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