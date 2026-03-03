'use client';

import React from 'react';
import { useTranslation } from '@/hooks/use-translation';

export function VideoSection() {
  const { t } = useTranslation();

  return (
    <section id="presentation-video" className="py-20 bg-slate-50 dark:bg-slate-900 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 is-visible:animate-in is-visible:fade-in is-visible:slide-in-from-bottom duration-700">
          <h2 className="text-2xl md:text-3xl font-bold uppercase text-primary mb-4">
            {t.video.title}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 italic max-w-2xl mx-auto">
            {t.video.subtitle}
          </p>
          <div className="w-24 h-1 bg-secondary mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 is-visible:animate-in is-visible:fade-in is-visible:zoom-in duration-1000">
          <div className="aspect-video">
            <iframe 
              className="w-full h-full"
              src="https://www.youtube.com/embed/zCsE8Cz4RjI" 
              title="Shenlanaifa Product Demo" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              referrerPolicy="strict-origin-when-cross-origin" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}