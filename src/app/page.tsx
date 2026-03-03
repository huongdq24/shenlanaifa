
'use client';

import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ProductCatalog } from '@/components/ProductCatalog';
import { AIRecommender } from '@/components/AIRecommender';
import { Footer } from '@/components/Footer';
import { useTranslation } from '@/hooks/use-translation';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function Home() {
  const { t } = useTranslation();
  const certImg = PlaceHolderImages.find(img => img.id === 'cert-1');
  const factoryImg = PlaceHolderImages.find(img => img.id === 'factory-interior');

  const applicationSectors = [
    { title: t.common.autoElectronics, hint: 'car interior' },
    { title: t.common.defense, hint: 'radar system' },
    { title: t.common.telecom, hint: 'server rack' },
    { title: t.common.homeAppliances, hint: 'washing machine board' }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        
        <ProductCatalog />

        <section id="about" className="py-24 bg-slate-50 dark:bg-slate-900">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div>
                  <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">{t.about.sectionSubtitle}</h2>
                  <h3 className="text-4xl font-extrabold mb-6">
                    {t.about.title}
                  </h3>
                  <p className="text-primary italic font-medium mb-8">
                    {t.about.motto}
                  </p>
                  <div className="space-y-4 text-muted-foreground leading-relaxed text-justify">
                    <p>{t.about.content1}</p>
                    <p>{t.about.content2}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-primary text-white p-6 rounded-xl text-center shadow-lg">
                    <div className="text-3xl font-black mb-1">15+</div>
                    <div className="text-[10px] uppercase font-bold opacity-80">{t.common.yearsExp}</div>
                  </div>
                  <div className="bg-white dark:bg-slate-800 p-6 rounded-xl text-center shadow-md border">
                    <div className="text-3xl font-black mb-1 text-primary">10+</div>
                    <div className="text-[10px] uppercase font-bold text-muted-foreground">{t.common.certificates}</div>
                  </div>
                  <div className="bg-primary text-white p-6 rounded-xl text-center shadow-lg">
                    <div className="text-3xl font-black mb-1">1000+</div>
                    <div className="text-[10px] uppercase font-bold opacity-80">{t.common.customers}</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {certImg && (
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-lg border-4 border-white dark:border-slate-800">
                    <Image src={certImg.imageUrl} alt={t.common.isoAlt} fill className="object-cover" />
                  </div>
                )}
                {factoryImg && (
                  <div className="relative aspect-[3/4] rounded-xl overflow-hidden shadow-lg mt-8 border-4 border-white dark:border-slate-800">
                    <Image src={factoryImg.imageUrl} alt={t.common.factoryAlt} fill className="object-cover" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <AIRecommender />

        <section id="applications" className="py-24 bg-white dark:bg-slate-950">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black uppercase mb-4">{t.applications.title}</h2>
              <div className="w-20 h-1 bg-primary mx-auto"></div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {applicationSectors.map((item, idx) => (
                <div key={idx} className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer">
                  <Image 
                    src={`https://picsum.photos/seed/${idx+100}/600/600`} 
                    alt={item.title} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    data-ai-hint={item.hint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex items-end p-6">
                    <span className="text-white font-bold text-lg">{item.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
