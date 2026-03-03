'use client';

import React from 'react';
import Image from 'next/image';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Phone, ChevronDown, Check, Menu, X } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

export function Header() {
  const { t, lang, toggleLanguage } = useTranslation();

  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-slate-900 border-b shadow-sm py-4">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-12 h-12">
            <Image 
              src="https://res.cloudinary.com/dqhgnzmtk/image/upload/v1772539876/logo_xf8mj4.webp" 
              alt="Shenlanaifa Logo" 
              fill 
              className="object-contain"
              priority
            />
          </div>
          <div>
            <h1 className="font-bold text-xl text-primary leading-none uppercase tracking-wide">Shenlanaifa</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{t.common.brandSub}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 mr-6">
            <a href="#products" className="text-sm font-medium hover:text-primary transition-colors">{t.nav.products}</a>
            <a href="#applications" className="text-sm font-medium hover:text-primary transition-colors">{t.nav.applications}</a>
            <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">{t.nav.contact}</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="gap-2 text-slate-600 dark:text-slate-300 hover:text-primary"
                  suppressHydrationWarning
                >
                  <img 
                    alt={lang === 'zh' ? 'CN' : 'VN'} 
                    className="w-5 h-auto rounded-sm shadow-sm" 
                    src={lang === 'zh' ? "https://lh3.googleusercontent.com/aida-public/AB6AXuDcYQXpHIHnVQMkPmu0H3A5BOGrDLQJxIZMnJZ5PTrScMhTk6X_ud5GCn0ghWxaIrKwsRQBGrx8MOUCXb8M6A6fauZHghUY1ztDaCo-ukT-WVaz_zlkjKtkZvqTtl6FQOC0X_jHYabelog_fFS3mNOSpBHZVacgkH2j738CPhIpAoMct4cSg0N0cNaUuPBbmXcuJIvYyMOXuwcO_MewrclspD6cTtJ64uwStWXS8ycsbpyCDXlA9pG4V3cjGMAiMB2sajeuGoJVs7kR" : "https://lh3.googleusercontent.com/aida-public/AB6AXuCsXeiJEtlXVeVBUvKT0xS9VyRZvHXOCjBnCPF0O7KL0CVeXWt9nBRxXF3gB_mXk2fAK1TPcWu9dmjfJjXpzEYeTp36a1VU6hLuSNGqq-mA2SsAPmvKsfv3a5Nw1g3dzeUq3ZRh3Snr1kdsqu-xv88WIz2NV6bjzlJ7aTLUnw15z0yU13U7miMxIQHpvXrsW12-l9HCF1KCUu6KRlqKGJbJPVjJwJIPP3URk6DqkaxFYEPGfzsAwRnQTPEl5F10X4U-tlMfy5W7rkTr"} 
                  />
                  <span className="font-medium">{lang === 'zh' ? '中文 (CN)' : 'Tiếng Việt (VN)'}</span>
                  <ChevronDown className="w-4 h-4 transition-transform" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => toggleLanguage('zh')} className="gap-3 py-3 cursor-pointer">
                  <img alt="CN" className="w-5 h-auto rounded-sm shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcYQXpHIHnVQMkPmu0H3A5BOGrDLQJxIZMnJZ5PTrScMhTk6X_ud5GCn0ghWxaIrKwsRQBGrx8MOUCXb8M6A6fauZHghUY1ztDaCo-ukT-WVaz_zlkjKtkZvqTtl6FQOC0X_jHYabelog_fFS3mNOSpBHZVacgkH2j738CPhIpAoMct4cSg0N0cNaUuPBbmXcuJIvYyMOXuwcO_MewrclspD6cTtJ64uwStWXS8ycsbpyCDXlA9pG4V3cjGMAiMB2sajeuGoJVs7kR" />
                  <span className="font-medium">中文 (CN)</span>
                  {lang === 'zh' && <Check className="w-4 h-4 ml-auto text-primary" />}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => toggleLanguage('vi')} className="gap-3 py-3 cursor-pointer">
                  <img alt="VN" className="w-5 h-auto rounded-sm shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsXeiJEtlXVeVBUvKT0xS9VyRZvHXOCjBnCPF0O7KL0CVeXWt9nBRxXF3gB_mXk2fAK1TPcWu9dmjfJjXpzEYeTp36a1VU6hLuSNGqq-mA2SsAPmvKsfv3a5Nw1g3dzeUq3ZRh3Snr1kdsqu-xv88WIz2NV6bjzlJ7aTLUnw15z0yU13U7miMxIQHpvXrsW12-l9HCF1KCUu6KRlqKGJbJPVjJwJIPP3URk6DqkaxFYEPGfzsAwRnQTPEl5F10X4U-tlMfy5W7rkTr" />
                  <span className="font-medium">Tiếng Việt (VN)</span>
                  {lang === 'vi' && <Check className="w-4 h-4 ml-auto text-primary" />}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="h-6 w-px bg-gray-200 dark:bg-gray-700"></div>

            <div className="flex items-center gap-2 text-primary font-bold">
              <Phone className="w-5 h-5" />
              <span>0989111312</span>
            </div>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden flex items-center gap-2">
            <div className="text-primary font-bold mr-2">
              <Phone className="w-5 h-5" />
            </div>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-80">
                <div className="flex flex-col gap-8 mt-8">
                  <div className="space-y-4">
                    <h3 className="text-lg font-bold text-primary px-2">Ngôn ngữ / 语言</h3>
                    <div className="grid grid-cols-1 gap-2">
                      <Button 
                        variant={lang === 'vi' ? 'default' : 'outline'} 
                        className="justify-start gap-4"
                        onClick={() => toggleLanguage('vi')}
                      >
                        <img alt="VN" className="w-6 h-auto" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsXeiJEtlXVeVBUvKT0xS9VyRZvHXOCjBnCPF0O7KL0CVeXWt9nBRxXF3gB_mXk2fAK1TPcWu9dmjfJjXpzEYeTp36a1VU6hLuSNGqq-mA2SsAPmvKsfv3a5Nw1g3dzeUq3ZRh3Snr1kdsqu-xv88WIz2NV6bjzlJ7aTLUnw15z0yU13U7miMxIQHpvXrsW12-l9HCF1KCUu6KRlqKGJbJPVjJwJIPP3URk6DqkaxFYEPGfzsAwRnQTPEl5F10X4U-tlMfy5W7rkTr" />
                        Tiếng Việt (VN)
                      </Button>
                      <Button 
                        variant={lang === 'zh' ? 'default' : 'outline'} 
                        className="justify-start gap-4"
                        onClick={() => toggleLanguage('zh')}
                      >
                        <img alt="CN" className="w-6 h-auto" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcYQXpHIHnVQMkPmu0H3A5BOGrDLQJxIZMnJZ5PTrScMhTk6X_ud5GCn0ghWxaIrKwsRQBGrx8MOUCXb8M6A6fauZHghUY1ztDaCo-ukT-WVaz_zlkjKtkZvqTtl6FQOC0X_jHYabelog_fFS3mNOSpBHZVacgkH2j738CPhIpAoMct4cSg0N0cNaUuPBbmXcuJIvYyMOXuwcO_MewrclspD6cTtJ64uwStWXS8ycsbpyCDXlA9pG4V3cjGMAiMB2sajeuGoJVs7kR" />
                        中文 (CN)
                      </Button>
                    </div>
                  </div>
                  
                  <div className="h-px bg-gray-200"></div>
                  
                  <div className="flex flex-col gap-4">
                    <a href="#products" className="text-lg font-medium hover:text-primary px-2 transition-colors">{t.nav.products}</a>
                    <a href="#applications" className="text-lg font-medium hover:text-primary px-2 transition-colors">{t.nav.applications}</a>
                    <a href="#contact" className="text-lg font-medium hover:text-primary px-2 transition-colors">{t.nav.contact}</a>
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
