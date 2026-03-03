'use client';

import React from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer id="contact" className="bg-primary text-white pt-16 pb-8 border-t-4 border-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-center text-2xl font-bold uppercase mb-12 tracking-wider">{t.contact.title}</h2>
        
        <div className="grid md:grid-cols-3 gap-12">
          {/* Address */}
          <div className="space-y-6">
            <h3 className="font-bold text-lg uppercase border-b border-white/20 pb-2 mb-4 inline-block">{t.contact.address}</h3>
            <div className="flex items-start gap-3 text-sm text-green-100">
              <MapPin className="w-5 h-5 text-secondary shrink-0" />
              <p>{t.contact.addressText}</p>
            </div>
            <div className="flex items-center gap-3 text-sm text-green-100">
              <Phone className="w-5 h-5 text-secondary shrink-0" />
              <p>+84 989111312</p>
            </div>
            <div className="flex items-center gap-3 text-sm text-green-100">
              <Mail className="w-5 h-5 text-secondary shrink-0" />
              <p>shenlanaifa2@gmail.com</p>
            </div>
          </div>

          {/* Work Hours */}
          <div className="space-y-6">
            <h3 className="font-bold text-lg uppercase border-b border-white/20 pb-2 mb-4 inline-block">{t.contact.workHours}</h3>
            <div className="flex items-center gap-3 text-sm text-green-100">
              <Clock className="w-5 h-5 text-secondary shrink-0" />
              <p>{t.contact.monSat}</p>
            </div>
            <div className="flex items-center gap-3 text-sm text-green-100">
              <Clock className="w-5 h-5 text-secondary shrink-0" />
              <p>{t.contact.sunday}</p>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg uppercase border-b border-white/20 pb-2 mb-4 inline-block">{t.contact.sendInquiry}</h3>
            <form className="space-y-3">
              <Input 
                className="bg-white text-gray-800 placeholder:text-gray-400 border-none h-10" 
                placeholder={t.contact.formName} 
              />
              <Input 
                className="bg-white text-gray-800 placeholder:text-gray-400 border-none h-10" 
                placeholder={t.contact.formEmail} 
              />
              <Textarea 
                className="bg-white text-gray-800 placeholder:text-gray-400 border-none min-h-[80px]" 
                placeholder={t.contact.formMsg} 
              />
              <Button className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold h-10 shadow-lg">
                {t.contact.formSubmit}
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center text-xs text-green-200">
          <p>{t.common.copyright}</p>
        </div>
      </div>
    </footer>
  );
}