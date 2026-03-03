
'use client';

import React from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Globe, Phone, Menu } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function Header() {
  const { t, lang, toggleLanguage } = useTranslation();

  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-slate-900 border-b shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded flex items-center justify-center text-white font-bold text-xl">S</div>
          <div className="hidden sm:block">
            <h1 className="font-bold text-lg text-primary leading-none uppercase tracking-wide">Shenlanaifa</h1>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{t.common.brandSub}</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#products" className="hover:text-primary transition-colors">{t.nav.products}</a>
          <a href="#about" className="hover:text-primary transition-colors">{t.nav.about}</a>
          <a href="#applications" className="hover:text-primary transition-colors">{t.nav.applications}</a>
          <a href="#ai-tool" className="hover:text-primary transition-colors text-accent font-bold">{t.nav.aiTool}</a>
          <a href="#contact" className="hover:text-primary transition-colors">{t.nav.contact}</a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 text-primary font-medium text-sm">
            <Phone className="w-4 h-4" />
            <span>0989111312</span>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <Globe className="w-4 h-4" />
                <span className="uppercase">{lang}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => toggleLanguage('vi')}>Tiếng Việt</DropdownMenuItem>
              <DropdownMenuItem onClick={() => toggleLanguage('zh')}>中文 (Chinese)</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
