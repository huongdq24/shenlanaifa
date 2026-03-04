'use client';

import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ProductCatalog } from '@/components/ProductCatalog';
import { VideoSection } from '@/components/VideoSection';
import { Footer } from '@/components/Footer';
import { useTranslation } from '@/hooks/use-translation';
import Image from 'next/image';
import { ShieldCheck, Leaf, Zap, Shield, Users, EyeOff, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Home() {
  const { t } = useTranslation();

  useEffect(() => {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const appFields = [
    { title: t.applications.auto, img: 'https://picsum.photos/seed/app1/600/600', hint: 'car electronics' },
    { title: t.applications.industrial, img: 'https://picsum.photos/seed/app2/600/600', hint: 'industrial control' },
    { title: t.applications.pcba, img: 'https://picsum.photos/seed/app3/600/600', hint: 'pcb circuit' },
    { title: t.applications.lighting, img: 'https://picsum.photos/seed/app4/600/600', hint: 'led lighting' },
    { title: t.applications.instrument, img: 'https://picsum.photos/seed/app5/600/600', hint: 'measuring tool' },
    { title: t.applications.storage, img: 'https://picsum.photos/seed/app6/600/600', hint: 'storage device' },
    { title: t.applications.power, img: 'https://picsum.photos/seed/app7/600/600', hint: 'telecom power' },
    { title: t.applications.telecom, img: 'https://picsum.photos/seed/app8/600/600', hint: 'communication gear' },
  ];

  const clientLogos = [
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589015/Layer_16_dzecfl.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589015/Layer_11_ig68sd.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589015/Layer_17_melldx.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589013/Layer_12_kcatko.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589014/Layer_6_y18zub.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589014/Layer_15_qmxzuo.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589015/Layer_8_xh7aka.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589015/Layer_10_dhlotp.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589015/Layer_9_hs2gsl.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589014/Layer_7_qlxszt.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589014/Layer_5_s4t2ma.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589014/Layer_13_xh9zod.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589014/Layer_3_oa3qkx.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589014/Layer_14_nkajt2.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589014/Layer_2_cuzhsm.png',
    'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772589014/Layer_4_salnym.png'
  ];

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary selection:text-white overflow-x-hidden scroll-smooth" suppressHydrationWarning>
      <Header />
      <main className="flex-grow">
        <Hero />
        
        <div className="reveal">
          <ProductCatalog />
        </div>

        <div className="reveal">
          <VideoSection />
        </div>

        {/* Quality quote */}
        <section className="py-12 bg-slate-50 dark:bg-slate-900 border-y dark:border-slate-800 overflow-hidden reveal">
          <div className="container mx-auto px-4 text-center is-visible:animate-in is-visible:fade-in is-visible:slide-in-from-bottom-4 duration-1000">
             <h2 className="text-xl md:text-2xl font-bold uppercase tracking-widest text-slate-800 dark:text-white">
               {t.common.qualityQuote}
             </h2>
          </div>
        </section>

        {/* Advantages Green Section */}
        <section className="py-20 bg-primary text-white relative reveal">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 is-visible:animate-in is-visible:fade-in is-visible:slide-in-from-bottom duration-700">
              <h2 className="text-2xl md:text-4xl font-bold uppercase mb-2">{t.about.titleFull}</h2>
              <p className="text-lg md:text-xl text-green-100 font-light">{t.common.experienceQuote}</p>
            </div>
            
            <div className="space-y-8 max-w-5xl mx-auto">
              {[
                { step: 1, data: t.advantages.one, img: 'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772544247/2_ekwc5s.png', reverse: false },
                { step: 2, data: t.advantages.two, img: 'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772539876/3_y3otoo.webp', reverse: true },
                { step: 3, data: t.advantages.three, img: 'https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772539876/4_kf2wum.webp', reverse: false },
              ].map((item, idx) => (
                <div 
                  key={item.step} 
                  className={`bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden flex flex-col ${item.reverse ? 'md:flex-row-reverse' : 'md:flex-row'} border border-white/20 group hover:bg-white/20 transition-all duration-500 hover:shadow-2xl is-visible:animate-in is-visible:fade-in ${item.reverse ? 'is-visible:slide-in-from-right-12' : 'is-visible:slide-in-from-left-12'} duration-1000 fill-mode-both`}
                  style={{ animationDelay: `${idx * 200}ms` }}
                >
                  <div className="p-6 md:p-8 md:w-1/2 flex items-start gap-4">
                    <span className="text-6xl md:text-8xl font-black text-white/20 leading-none group-hover:text-white/40 transition-colors duration-500">{item.step}</span>
                    <div>
                      <h3 className="font-bold text-lg mb-2 text-secondary group-hover:scale-105 transition-transform origin-left">{item.data.title}</h3>
                      <p className="text-sm text-gray-200 text-justify leading-relaxed">{item.data.desc}</p>
                    </div>
                  </div>
                  <div className="md:w-1/2 h-48 md:h-auto relative overflow-hidden">
                    <Image src={item.img} alt={item.data.title} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
                  </div>
                </div>
              ))}

              {/* Special 4th Advantage - Personnel Image */}
              <div className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden flex flex-col md:flex-row border border-white/20 group hover:bg-white/20 transition-all duration-500 hover:shadow-2xl is-visible:animate-in is-visible:fade-in is-visible:slide-in-from-bottom-12 duration-1000 fill-mode-both">
                <div className="md:w-1/2 h-64 md:h-80 relative overflow-hidden">
                  <Image 
                    src="https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772539876/5_ntymn3.webp" 
                    alt={t.advantages.four.title} 
                    fill 
                    className="object-cover object-top group-hover:scale-110 transition-transform duration-1000" 
                  />
                </div>
                <div className="p-6 md:p-10 md:w-1/2 flex items-center gap-6">
                  <span className="text-7xl md:text-9xl font-black text-white/20 leading-none group-hover:text-white/40 transition-colors duration-500">4</span>
                  <div>
                    <h3 className="font-bold text-xl mb-3 text-secondary group-hover:scale-105 transition-transform origin-left">{t.advantages.four.title}</h3>
                    <p className="text-base text-gray-100 text-justify leading-relaxed">{t.advantages.four.desc}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Application Grid */}
        <section id="applications" className="py-20 bg-white dark:bg-slate-950 reveal">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 is-visible:animate-in is-visible:fade-in is-visible:slide-in-from-bottom duration-700">
              <h2 className="text-2xl md:text-3xl font-bold uppercase text-primary mb-2">{t.applications.title}</h2>
              <p className="text-gray-500 dark:text-gray-400 italic">{t.common.deepUnderstanding}</p>
              <div className="w-24 h-1 bg-secondary mx-auto mt-4 rounded-full is-visible:animate-in is-visible:zoom-in duration-1000"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {appFields.map((field, idx) => (
                <div 
                  key={idx} 
                  className="relative group overflow-hidden rounded-lg aspect-square shadow-md hover:shadow-xl transition-all duration-500 is-visible:animate-in is-visible:fade-in is-visible:zoom-in-95 duration-700 fill-mode-both"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <Image 
                    src={field.img} 
                    alt={field.title} 
                    fill 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                    data-ai-hint={field.hint}
                  />
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/20 transition-colors duration-500 flex items-end justify-center pb-4">
                    <span className="text-white font-bold text-[10px] md:text-sm text-center px-2 group-hover:scale-110 transition-transform duration-500">{field.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why choose us icons grid (Dark version) */}
        <section className="py-16 bg-primary text-white border-t border-white/10 reveal">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold uppercase mb-12 relative inline-block is-visible:animate-in is-visible:fade-in is-visible:slide-in-from-bottom duration-700">
              {t.advantages.title}
              <span className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-secondary is-visible:animate-in is-visible:slide-in-from-left duration-1000"></span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-5xl mx-auto">
              {[
                { icon: <Zap className="w-10 h-10 md:w-12 md:h-12" />, label: t.common.fastCureLabel },
                { icon: <Shield className="w-10 h-10 md:w-12 md:h-12" />, label: t.common.insulationLabel },
                { icon: <ShieldCheck className="w-10 h-10 md:w-12 md:h-12" />, label: t.common.protectChips },
                { icon: <Leaf className="w-10 h-10 md:w-12 md:h-12" />, label: t.common.ecoLabel },
                { icon: <TrendingUp className="w-10 h-10 md:w-12 md:h-12" />, label: t.common.excellentPerformanceLabel },
                { icon: <EyeOff className="w-10 h-10 md:w-12 md:h-12" />, label: t.common.transparentLabel },
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  className="flex flex-col items-center group is-visible:animate-in is-visible:fade-in is-visible:zoom-in duration-500 fill-mode-both"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="mb-3 text-secondary group-hover:scale-125 group-hover:rotate-6 transition-all duration-500">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-[10px] md:text-sm uppercase tracking-wider group-hover:text-secondary transition-colors duration-300">{item.label}</h4>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Human Interaction section */}
        <section className="py-20 bg-slate-50 dark:bg-slate-900 overflow-hidden reveal">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12 bg-white dark:bg-slate-800 rounded-2xl p-6 md:p-8 shadow-sm max-w-5xl mx-auto is-visible:animate-in is-visible:fade-in is-visible:slide-in-from-bottom-12 duration-1000">
              <div className="md:w-1/2 relative h-64 w-full md:h-80 rounded-xl overflow-hidden shadow-lg group">
                <Image 
                  src="https://picsum.photos/seed/team/800/600" 
                  alt="Team" 
                  fill 
                  className="object-cover group-hover:scale-110 transition-transform duration-1000" 
                  data-ai-hint="team meeting"
                />
              </div>
              <div className="md:w-1/2 space-y-6">
                <div className="flex items-center gap-3 text-primary is-visible:animate-in is-visible:fade-in is-visible:slide-in-from-right duration-700">
                  <Users className="w-8 h-8 md:w-10 md:h-10 text-primary animate-bounce" />
                  <h2 className="text-xl md:text-2xl font-bold uppercase text-slate-800 dark:text-white">{t.common.humanInteraction}</h2>
                </div>
                <ul className="space-y-4">
                  {[
                    { title: t.common.techAssuranceTitle, desc: t.common.techAssuranceDesc },
                    { title: t.common.heartServiceTitle, desc: t.common.heartServiceDesc },
                    { title: t.common.professionalEfficiencyTitle, desc: t.common.professionalEfficiencyDesc }
                  ].map((item, i) => (
                    <li 
                      key={i} 
                      className="is-visible:animate-in is-visible:fade-in is-visible:slide-in-from-right duration-700 fill-mode-both"
                      style={{ animationDelay: `${400 + i * 200}ms` }}
                    >
                      <h4 className="font-bold text-primary group-hover:translate-x-1 transition-transform">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Client Brands */}
        <section className="py-16 bg-white dark:bg-slate-950 border-t dark:border-slate-800 overflow-hidden reveal">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-xl font-bold text-primary mb-2 is-visible:animate-in is-visible:fade-in duration-1000">{t.common.ourClients}</h3>
            <p className="text-base md:text-lg font-bold text-slate-700 dark:text-slate-200 mb-8 is-visible:animate-in is-visible:fade-in duration-1000 delay-200">{t.common.lookForwardToService}</p>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-6 md:gap-8 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-700">
              {clientLogos.map((logo, i) => (
                <div 
                  key={i} 
                  className="relative h-12 md:h-16 w-full flex items-center justify-center hover:scale-110 transition-all cursor-default is-visible:animate-in is-visible:fade-in is-visible:zoom-in duration-500 fill-mode-both"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <Image 
                    src={logo} 
                    alt={`Client Logo ${i + 1}`} 
                    fill 
                    className="object-contain"
                  />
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