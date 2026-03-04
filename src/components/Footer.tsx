'use client';

import React, { useState } from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Updated with the latest Google Apps Script Web App URL Version 2
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz3EHGxVacyo-LuzLYntEfleOh4K6izH1xMvD2p5iU2MJFs9S6Qy8pAxHBjTz3qBMqQ4Q/exec';

export function Footer() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation: Name is required, and at least Email or Phone must be provided
    if (!formData.name.trim()) {
      return;
    }

    if (!formData.email.trim() && !formData.phone.trim()) {
      toast({
        variant: "destructive",
        title: t.contact.validationError
      });
      return;
    }

    setLoading(true);

    try {
      // Note: We use 'no-cors' mode for Google Apps Script to avoid CORS preflight issues
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      toast({
        title: t.contact.success,
      });

      // Clear form
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });
    } catch (error) {
      console.error('Submission error:', error);
      toast({
        variant: "destructive",
        title: t.contact.error,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer id="contact" className="bg-primary text-white pt-16 pb-8 border-t-4 border-secondary" suppressHydrationWarning>
      <div className="container mx-auto px-4">
        <h2 className="text-center text-2xl font-bold uppercase mb-12 tracking-wider">{t.contact.title}</h2>
        
        <div className="grid md:grid-cols-3 gap-12">
          {/* Address */}
          <div className="space-y-6">
            <h3 className="font-bold text-lg uppercase border-b border-white/20 pb-2 mb-4 inline-block">{t.contact.address}</h3>
            
            <a 
              href="https://www.google.com/maps/search/?api=1&query=317+Nguyễn+Quyền,+Khu+Khả+Lễ,+Võ+Cường,+Bắc+Ninh" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-sm text-green-100 hover:text-white transition-colors group"
            >
              <MapPin className="w-5 h-5 text-secondary shrink-0 group-hover:scale-110 transition-transform" />
              <p>{t.contact.addressText}</p>
            </a>

            <a 
              href="tel:+84989111312" 
              className="flex items-center gap-3 text-sm text-green-100 hover:text-white transition-colors group"
            >
              <Phone className="w-5 h-5 text-secondary shrink-0 group-hover:scale-110 transition-transform" />
              <p>+84 989111312</p>
            </a>

            <a 
              href="mailto:shenlanaifa2@gmail.com" 
              className="flex items-center gap-3 text-sm text-green-100 hover:text-white transition-colors group"
            >
              <Mail className="w-5 h-5 text-secondary shrink-0 group-hover:scale-110 transition-transform" />
              <p>shenlanaifa2@gmail.com</p>
            </a>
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
            <form onSubmit={handleSubmit} className="space-y-3">
              <Input 
                className="bg-white text-gray-800 placeholder:text-gray-400 border-none h-10" 
                placeholder={t.contact.formName}
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                suppressHydrationWarning
              />
              <Input 
                className="bg-white text-gray-800 placeholder:text-gray-400 border-none h-10" 
                placeholder={t.contact.formEmail}
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                suppressHydrationWarning
              />
              <Input 
                className="bg-white text-gray-800 placeholder:text-gray-400 border-none h-10" 
                placeholder={t.contact.formPhone}
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                suppressHydrationWarning
              />
              <Textarea 
                className="bg-white text-gray-800 placeholder:text-gray-400 border-none min-h-[80px]" 
                placeholder={t.contact.formMsg}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                suppressHydrationWarning
              />
              <Button 
                type="submit"
                disabled={loading}
                className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold h-10 shadow-lg gap-2"
                suppressHydrationWarning
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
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