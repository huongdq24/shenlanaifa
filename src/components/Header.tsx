'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Phone, Facebook, Instagram, ChevronDown, Check, Menu } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function Header() {
  const { t, lang, toggleLanguage } = useTranslation();

  const socialLinks = {
    facebook: "https://www.facebook.com/people/S%C6%A1n-Ph%E1%BB%A7-B%E1%BA%A3o-V%E1%BB%87-Bo-M%E1%BA%A1ch-Shenlan-Aifa/61566172888573/",
    instagram: "https://www.instagram.com/shenlanaifavietnam/"
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b shadow-sm py-3 animate-in fade-in slide-in-from-top duration-700" suppressHydrationWarning>
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="relative w-10 h-10 md:w-12 md:h-12 overflow-hidden rounded-lg transition-transform duration-500 group-hover:scale-110">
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
              {t.common.brandSub}
            </p>
          </div>
        </div>

        {/* Right Section: Contact & Socials */}
        <div className="flex items-center gap-4 md:gap-8">
          {/* Contact Details (Desktop) */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex items-center gap-2 text-slate-700 font-bold text-sm hover:text-primary transition-colors cursor-pointer">
              <Phone className="w-4 h-4 text-primary animate-pulse" />
              <span>0989111312</span>
            </div>
            <div className="flex items-center gap-3">
              <a 
                href={socialLinks.facebook} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-primary hover:scale-125 transition-transform duration-300"
              >
                <Facebook className="w-5 h-5 fill-current" />
              </a>
              <a 
                href={socialLinks.instagram} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-primary hover:scale-125 transition-transform duration-300"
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
                  className="gap-2 text-slate-600 hover:text-primary px-2 transition-all"
                  suppressHydrationWarning
                >
                  <img 
                    alt={lang === 'zh' ? 'CN' : 'VN'} 
                    className="w-5 h-auto rounded-sm shadow-sm" 
                    src={lang === 'zh' ? "https://lh3.googleusercontent.com/aida-public/AB6AXuDcYQXpHIHnVQMkPmu0H3A5BOGrDLQJxIZMnJZ5PTrScMhTk6X_ud5GCn0ghWxaIrKwsRQBGrx8MOUCXb8M6A6fauZHghUY1ztDaCo-ukT-WVaz_zlkjKtkZvqTtl6FQOC0X_jHYabelog_fFS3mNOSpBHZVacgkH2j738CPhIpAoMct4cSg0N0cNaUuPBbmXcuJIvYyMOXuwcO_MewrclspD6cTtJ64uwStWXS8ycsbpyCDXlA9pG4V3cjGMAiMB2sajeuGoJVs7kR" : "https://lh3.googleusercontent.com/aida-public/AB6AXuCsXeiJEtlXVeVBUvKT0xS9VyRZvHXOCjBnCPF0O7KL0CVeXWt9nBRxXF3gB_mXk2fAK1TPcWu9dmjfJjXpzEYeTp36a1VU6hLuSNGqq-mA2SsAPmvKsfv3a5Nw1g3dzeUq3ZRh3Snr1kdsqu-xv88WIz2NV6bjzlJ7aTLUnw15z0yU13U7miMxIQHpvXrsW12-l9HCF1KCUu6KRlqKGJbJPVjJwJIPP3URk6DqkaxFYEPGfzsAwRnQTPEl5F10X4U-tlMfy5W7rkTr"} 
                  />
                  <ChevronDown className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="animate-in fade-in zoom-in-95 duration-200">
                <DropdownMenuItem onClick={() => toggleLanguage('zh')} className="gap-2 cursor-pointer">
                  <img alt="CN" className="w-4 h-auto" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcYQXpHIHnVQMkPmu0H3A5BOGrDLQJxIZMnJZ5PTrScMhTk6X_ud5GCn0ghWxaIrKwsRQBGrx8MOUCXb8M6A6fauZHghUY1ztDaCo-ukT-WVaz_zlkjKtkZvqTtl6FQOC0X_jHYabelog_fFS3mNOSpBHZVacgkH2j738CPhIpAoMct4cSg0N0cNaUuPBbmXcuJIvYyMOXuwcO_MewrclspD6cTtJ64uwStWXS8ycsbpyCDXlA9pG4V3cjGMAiMB2sajeuGoJVs7kR" />
                  <span>中文 (CN)</span>
                  {lang === 'zh' && <Check className="w-3 h-3 ml-auto text-primary" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => toggleLanguage('vi')} className="gap-2 cursor-pointer">
                  <img alt="VN" className="w-4 h-auto" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsXeiJEtlXVeVBUvKT0xS9VyRZvHXOCjBnCPF0O7KL0CVeXWt9nBRxXF3gB_mXk2fAK1TPcWu9dmjfJjXpzEYeTp36a1VU6hLuSNGqq-mA2SsAPmvKsfv3a5Nw1g3dzeUq3ZRh3Snr1kdsqu-xv88WIz2NV6bjzlJ7aTLUnw15z0yU13U7miMxIQHpvXrsW12-l9HCF1KCUu6KRlqKGJbJPVjJwJIPP3URk6DqkaxFYEPGfzsAwRnQTPEl5F10X4U-tlMfy5W7rkTr" />
                  <span>Tiếng Việt (VN)</span>
                  {lang === 'vi' && <Check className="w-3 h-3 ml-auto text-primary" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="animate-in slide-in-from-right duration-500">
                <div className="flex flex-col gap-6 mt-10">
                  <div className="flex items-center gap-4 text-primary font-bold">
                    <Phone className="w-5 h-5 animate-pulse" />
                    <span>0989111312</span>
                  </div>
                  <nav className="flex flex-col gap-4 text-lg font-medium">
                    <a href="#products" className="hover:text-primary transition-colors hover:translate-x-1 transition-transform">{t.nav.products}</a>
                    <a href="#applications" className="hover:text-primary transition-colors hover:translate-x-1 transition-transform">{t.nav.applications}</a>
                    <a href="#contact" className="hover:text-primary transition-colors hover:translate-x-1 transition-transform">{t.nav.contact}</a>
                  </nav>
                  <div className="flex items-center gap-4 pt-4 border-t">
                    <a 
                      href={socialLinks.facebook} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-primary hover:scale-125 transition-transform"
                    >
                      <Facebook className="w-6 h-6" />
                    </a>
                    <a 
                      href={socialLinks.instagram} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-primary hover:scale-125 transition-transform"
                    >
                      <Instagram className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
