
'use client';

import React from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, Zap, Droplets, FlaskConical } from 'lucide-react';

export function ProductCatalog() {
  const { t } = useTranslation();

  const products = [
    { 
      id: 'uv', 
      icon: <Zap className="w-10 h-10" />, 
      data: t.products.uv,
      color: 'bg-blue-500'
    },
    { 
      id: 'pu', 
      icon: <Shield className="w-10 h-10" />, 
      data: t.products.pu,
      color: 'bg-green-500'
    },
    { 
      id: 'silicone', 
      icon: <Droplets className="w-10 h-10" />, 
      data: t.products.silicone,
      color: 'bg-orange-500'
    },
    { 
      id: 'acrylic', 
      icon: <FlaskConical className="w-10 h-10" />, 
      data: t.products.acrylic,
      color: 'bg-purple-500'
    }
  ];

  return (
    <section id="products" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">Product Catalog</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 dark:text-white leading-tight">
              GIẢI PHÁP SƠN PHỦ <br/><span className="text-primary">ĐA DẠNG CHUYÊN SÂU</span>
            </h3>
          </div>
          <p className="text-muted-foreground max-w-sm">
            Cung cấp đầy đủ các hệ sơn từ UV, PU đến Silicone đáp ứng mọi tiêu chuẩn khắt khe nhất.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p) => (
            <Card key={p.id} className="group hover:shadow-2xl transition-all duration-300 border-none bg-slate-50 dark:bg-slate-900 overflow-hidden">
              <div className={`h-2 w-full ${p.color}`}></div>
              <CardHeader className="pb-2">
                <div className={`mb-4 w-16 h-16 rounded-xl flex items-center justify-center text-white ${p.color} shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {p.icon}
                </div>
                <Badge variant="outline" className="w-fit mb-2 font-mono text-[10px] opacity-70">
                  {p.data.code}
                </Badge>
                <CardTitle className="text-xl group-hover:text-primary transition-colors">{p.data.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed text-justify">
                  {p.data.desc}
                </p>
                <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary cursor-pointer hover:underline">Xem chi tiết</span>
                  <div className="h-0.5 w-12 bg-primary"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
