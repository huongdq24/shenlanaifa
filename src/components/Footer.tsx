
'use client';

import React from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail, Clock, Send, Facebook, Info } from 'lucide-react';

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer id="contact" className="bg-primary text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white rounded flex items-center justify-center text-primary font-bold text-xl">S</div>
              <h2 className="text-2xl font-bold uppercase tracking-wider">Shenlanaifa</h2>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Thương hiệu hàng đầu về giải pháp sơn ba chống toàn cầu. 15 năm chuyên tâm kiến tạo và phát triển.
            </p>
            <div className="flex gap-4">
              <Button variant="outline" size="icon" className="rounded-full border-white/20 bg-white/10 hover:bg-white/20 text-white">
                <Facebook className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full border-white/20 bg-white/10 hover:bg-white/20 text-white">
                <Info className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-secondary" />
              {t.contact.address}
            </h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              {t.contact.addressText}
            </p>
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-secondary" />
                <span>+84 989111312</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-4 h-4 text-secondary" />
                <span>shenlanaifa2@gmail.com</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-secondary" />
              Thời gian làm việc
            </h3>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li className="flex justify-between">
                <span>Thứ 2 - Thứ 7:</span>
                <span className="font-medium text-white">8:30AM - 5:30PM</span>
              </li>
              <li className="flex justify-between">
                <span>Chủ nhật:</span>
                <span className="font-medium text-white">Nghỉ</span>
              </li>
            </ul>
          </div>

          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/10">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Send className="w-5 h-5 text-secondary" />
              Gửi yêu cầu
            </h3>
            <form className="space-y-3">
              <Input placeholder={t.contact.formName} className="bg-white/5 border-white/10 text-white placeholder:text-white/40 h-10" />
              <Input placeholder={t.contact.formEmail} className="bg-white/5 border-white/10 text-white placeholder:text-white/40 h-10" />
              <Textarea placeholder={t.contact.formMsg} className="bg-white/5 border-white/10 text-white placeholder:text-white/40 min-h-[80px]" />
              <Button className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold h-10">
                {t.contact.formSubmit}
              </Button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-xs text-primary-foreground/40">
          <p>© 2023 Công Ty TNHH Vật Liệu Mới Shenlanaifa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
