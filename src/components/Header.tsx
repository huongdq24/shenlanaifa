'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Phone, Facebook, Instagram, Menu, Globe, ChevronDown } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from '@/lib/utils';

export function Header() {
  const { t, lang, toggleLanguage } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const socialLinks = {
    facebook: "https://www.facebook.com/people/S%C6%A1n-Ph%E1%BB%A7-B%E1%BA%A3o-V%E1%BB%87-Bo-M%E1%BA%A1ch-Shenlan-Aifa/61566172888573/",
    instagram: "https://www.instagram.com/shenlanaifavietnam/"
  };

  const languages = [
    { code: 'vi', label: 'Tiếng Việt' },
    { code: 'zh', label: '中文 (Chinese)' },
    { code: 'en', label: 'English' }
  ] as const;

  const currentLangLabel = languages.find(l => l.code === lang)?.label || 'Tiếng Việt';

  return (
    <header 
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-700 ease-in-out",
        isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-lg py-2 border-b border-slate-200" 
          : "bg-white/40 backdrop-blur-sm py-5 border-b border-transparent"
      )} 
      suppressHydrationWarning
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative w-10 h-10 md:w-12 md:h-12 overflow-hidden rounded-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
            <Image 
              src="https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772539876/logo_xf8mj4.webp" 
              alt="Shenlanaifa Logo" 
              fill 
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col">
            <h1 className="font-black text-lg md:text-xl text-primary leading-none tracking-tight uppercase">
              SHENLANAIFA
            </h1>
            <p className="text-[10px] md:text-[12px] font-bold text-primary/80 uppercase tracking-[0.2em]">
              深兰爱法
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden lg:flex items-center gap-6">
            <a 
              href="tel:+84989111312" 
              className="flex items-center gap-2 text-slate-700 font-bold text-sm hover:text-primary transition-all group"
            >
              <Phone className="w-4 h-4 text-primary group-hover:scale-125 transition-transform" />
              <span>0989111312</span>
            </a>
            <div className="flex items-center gap-3">
              <a 
                href={socialLinks.facebook} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-primary hover:scale-125 transition-transform duration-300 hover:drop-shadow-[0_0_8px_rgba(22,101,52,0.4)]"
              >
                <Facebook className="w-5 h-5 fill-current" />
              </a>
              <a 
                href={socialLinks.instagram} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-primary hover:scale-125 transition-transform duration-300 hover:drop-shadow-[0_0_8px_rgba(22,101,52,0.4)]"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="gap-2 text-slate-600 hover:text-primary px-3 transition-all font-bold text-xs hover:bg-primary/5" 
                >
                  <Globe className="w-4 h-4 text-primary" />
                  <span className="hidden sm:inline">{currentLangLabel}</span>
                  <span className="sm:hidden">{lang.toUpperCase()}</span>
                  <ChevronDown className="w-3 h-3 opacity-50" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 animate-in fade-in zoom-in-95 duration-200">
                {languages.map((item) => (
                  <DropdownMenuItem
                    key={item.code}
                    onClick={() => toggleLanguage(item.code)}
                    className={cn(
                      "flex justify-start font-bold text-xs cursor-pointer px-4 py-2 transition-colors",
                      lang === item.code ? "text-primary bg-primary/5" : "text-slate-600 hover:bg-slate-50"
                    )}
                  >
                    {item.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden hover:bg-primary/5 transition-colors">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="transition-transform duration-500">
                <SheetHeader className="sr-only">
                  <SheetTitle>Menu</SheetTitle>
                  <SheetDescription>Navigation</SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-6 mt-10">
                  <a href="tel:+84989111312" className="flex items-center gap-4 text-primary font-bold animate-in slide-in-from-right delay-100">
                    <Phone className="w-5 h-5 animate-float" />
                    <span>0989111312</span>
                  </a>
                  <nav className="flex flex-col gap-4 text-lg font-bold">
                    <a href="#products" className="hover:text-primary transition-all hover:translate-x-2 animate-in slide-in-from-right delay-200">{t.nav.products}</a>
                    <a href="#applications" className="hover:text-primary transition-all hover:translate-x-2 animate-in slide-in-from-right delay-300">{t.nav.applications}</a>
                    <a href="#contact" className="hover:text-primary transition-all hover:translate-x-2 animate-in slide-in-from-right delay-400">{t.nav.contact}</a>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}