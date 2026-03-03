'use client';

import React from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Phone, ChevronDown, Check } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function Header() {
  const { t, lang, toggleLanguage } = useTranslation();

  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-slate-900 border-b shadow-sm py-4">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-secondary to-primary rounded flex items-center justify-center text-white font-bold text-xl">S</div>
          <div>
            <h1 className="font-bold text-xl text-primary leading-none uppercase tracking-wide">Shenlanaifa</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{t.common.brandSub}</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2 text-slate-600 dark:text-slate-300 hover:text-primary">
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

          <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 hidden md:block"></div>

          <div className="hidden md:flex items-center gap-2 text-primary font-bold">
            <Phone className="w-5 h-5" />
            <span>0989111312</span>
          </div>
        </div>
      </div>
    </header>
  );
}