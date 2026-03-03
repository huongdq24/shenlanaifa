
'use client';

import React, { useState } from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { recommendProduct, type ProductRecommendationOutput } from '@/ai/flows/ai-product-recommender-flow';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Sparkles, Loader2, CheckCircle2 } from 'lucide-react';

export function AIRecommender() {
  const { t, lang } = useTranslation();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ProductRecommendationOutput | null>(null);

  const [formData, setFormData] = useState({
    applicationDescription: '',
    environmentalConditions: '',
    desiredProperties: '',
    materialToBeCoated: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const recommendation = await recommendProduct({
        ...formData,
        language: lang as 'vi' | 'zh'
      });
      setResult(recommendation);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-tool" className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            <span>{t.ai.badge}</span>
          </div>
          <h2 className="text-3xl font-bold mb-4">{t.ai.title}</h2>
          <p className="text-muted-foreground">{t.ai.description}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <Card className="shadow-xl">
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t.ai.appLabel}</label>
                  <Textarea 
                    placeholder={t.ai.inputPlaceholder} 
                    required
                    value={formData.applicationDescription}
                    onChange={(e) => setFormData({...formData, applicationDescription: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t.ai.envLabel}</label>
                    <Input 
                      placeholder={t.ai.envPlaceholder} 
                      value={formData.environmentalConditions}
                      onChange={(e) => setFormData({...formData, environmentalConditions: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t.ai.propLabel}</label>
                    <Input 
                      placeholder={t.ai.propPlaceholder} 
                      value={formData.desiredProperties}
                      onChange={(e) => setFormData({...formData, desiredProperties: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t.ai.materialLabel}</label>
                  <Input 
                    placeholder={t.ai.materialPlaceholder} 
                    value={formData.materialToBeCoated}
                    onChange={(e) => setFormData({...formData, materialToBeCoated: e.target.value})}
                  />
                </div>
                <Button className="w-full h-12 gap-2 text-lg" disabled={loading}>
                  {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
                  {loading ? t.ai.loading : t.ai.submit}
                </Button>
              </form>
            </CardContent>
          </Card>

          {result ? (
            <Card className="border-primary/20 bg-white dark:bg-slate-900 shadow-xl animate-in fade-in slide-in-from-right-4 duration-500">
              <CardHeader className="bg-primary/5">
                <CardTitle className="flex items-center gap-2 text-primary">
                  <CheckCircle2 className="w-6 h-6" />
                  {t.ai.resultTitle}
                </CardTitle>
                <CardDescription>{t.ai.resultSubtitle}</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div>
                  <h4 className="text-2xl font-bold text-primary mb-1">{result.recommendedProduct}</h4>
                  <span className="inline-block px-2 py-1 bg-secondary/10 text-secondary rounded text-xs font-bold uppercase tracking-widest">
                    {t.common.category}: {result.productCategory}
                  </span>
                </div>
                
                <div className="space-y-2">
                  <h5 className="font-bold">{t.common.reason}:</h5>
                  <p className="text-sm leading-relaxed text-muted-foreground">{result.justification}</p>
                </div>

                <div className="space-y-2">
                  <h5 className="font-bold">{t.common.keyFeatures}:</h5>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {result.keyFeatures.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-primary mt-1">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                {result.notes && (
                  <div className="p-4 bg-muted rounded-lg text-sm italic">
                    <span className="font-bold not-italic">{t.common.note}:</span> {result.notes}
                  </div>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-xl text-muted-foreground">
              <Sparkles className="w-12 h-12 mb-4 opacity-20" />
              <p>{t.ai.emptyState}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
