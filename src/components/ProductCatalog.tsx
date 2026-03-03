'use client';

import React from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function ProductCatalog() {
  const { t } = useTranslation();
  const certImgs = PlaceHolderImages.filter(img => img.id.startsWith('cert-'));

  const products = [
    { id: 'uv', data: t.products.uv },
    { id: 'pu', data: t.products.pu },
    { id: 'silicone', data: t.products.silicone },
    { id: 'acrylic', data: t.products.acrylic }
  ];

  return (
    <section id="products" className="py-16 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Product List */}
          <div className="lg:col-span-5 space-y-10">
            {products.map((p) => (
              <div key={p.id} className="group cursor-default">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 uppercase mb-1 group-hover:text-primary transition-colors">
                  {p.data.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-2 font-mono">
                  {p.data.code}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed text-justify">
                  {p.data.desc}
                </p>
                <div className="h-0.5 w-12 bg-secondary mt-4 group-hover:w-full transition-all duration-500"></div>
              </div>
            ))}
          </div>

          {/* Company Intro & Stats */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-8 shadow-sm h-full border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-10 w-1 bg-primary rounded-full"></div>
                <div>
                  <h2 className="text-3xl font-bold uppercase text-slate-800 dark:text-white">
                    {t.about.sectionSubtitle.split(' ')[0]} <span className="text-primary">{t.about.sectionSubtitle.split(' ')[1]}</span>
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 italic mt-1 font-medium">{t.about.motto}</p>
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-primary mb-4">{t.about.title}</h3>
              
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1 text-sm text-gray-600 dark:text-gray-300 leading-relaxed space-y-4 text-justify">
                  <p>{t.about.content1}</p>
                  <p>{t.about.content2}</p>
                  <p className="font-medium text-primary">{t.contact.brandDesc}</p>
                </div>
                
                <div className="md:w-48 flex flex-col gap-4">
                  <div className="bg-primary text-white p-4 rounded text-center shadow-lg hover:-translate-y-1 transition-transform duration-300">
                    <div className="text-3xl font-black mb-1">10+</div>
                    <div className="text-[10px] uppercase font-bold tracking-wider opacity-90">{t.common.certificates}</div>
                  </div>
                  <div className="bg-primary text-white p-4 rounded text-center shadow-lg hover:-translate-y-1 transition-transform duration-300">
                    <div className="text-3xl font-black mb-1">100+</div>
                    <div className="text-[10px] uppercase font-bold tracking-wider opacity-90">{t.applications.title}</div>
                  </div>
                  <div className="bg-primary text-white p-4 rounded text-center shadow-lg hover:-translate-y-1 transition-transform duration-300">
                    <div className="text-3xl font-black mb-1">1000+</div>
                    <div className="text-[10px] uppercase font-bold tracking-wider opacity-90">{t.common.customers}</div>
                  </div>
                </div>
              </div>

              {/* Certificates Preview */}
              <div className="mt-8 grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 p-1 shadow border border-gray-200 dark:border-gray-700 aspect-[3/4] relative overflow-hidden">
                    <Image 
                      src={`https://picsum.photos/seed/${i+50}/300/400`} 
                      alt="Certificate" 
                      fill 
                      className="object-cover" 
                      data-ai-hint="certificate"
                    />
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