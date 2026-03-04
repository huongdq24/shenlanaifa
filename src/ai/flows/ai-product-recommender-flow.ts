'use server';
/**
 * @fileOverview An AI-powered product recommender for Shenlanaifa coating products.
 *
 * - recommendProduct - A function that handles the product recommendation process.
 * - ProductRecommendationInput - The input type for the recommendProduct function.
 * - ProductRecommendationOutput - The return type for the recommendProduct function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductRecommendationInputSchema = z.object({
  applicationDescription: z
    .string()
    .describe(
      'Detailed description of the application and industry where the product will be used.'
    ),
  environmentalConditions: z
    .string()
    .describe(
      'Environmental conditions the product will face (e.g., temperature range, chemical exposure, humidity, UV).'
    ),
  desiredProperties: z
    .string()
    .describe(
      'Desired characteristics of the coating (e.g., transparency, fast curing, insulation, low viscosity).'
    ),
  materialToBeCoated: z
    .string()
    .describe('Material or surface to be coated (e.g., PCB, metal, plastic).'),
  applicationMethodPreference: z
    .string()
    .optional()
    .describe('Preferred application method (e.g., spray, dip, brush).'),
  language: z.enum(['vi', 'zh', 'en']).describe('The language to provide the response in.'),
});
export type ProductRecommendationInput = z.infer<typeof ProductRecommendationInputSchema>;

const ProductRecommendationOutputSchema = z.object({
  recommendedProduct: z.string().describe('Name of the recommended coating product.'),
  productCategory: z.enum(['UV', 'Polyurethane', 'Silicone', 'Acrylic']).describe('Product category.'),
  justification: z.string().describe('Detailed explanation of why this product is recommended.'),
  keyFeatures: z.array(z.string()).describe('List of key features of the recommended product.'),
  notes: z.string().optional().describe('Any additional notes or considerations.'),
});
export type ProductRecommendationOutput = z.infer<typeof ProductRecommendationOutputSchema>;

export async function recommendProduct(
  input: ProductRecommendationInput
): Promise<ProductRecommendationOutput> {
  return productRecommendationFlow(input);
}

const productRecommendationPrompt = ai.definePrompt({
  name: 'productRecommendationPrompt',
  input: {schema: ProductRecommendationInputSchema},
  output: {schema: ProductRecommendationOutputSchema},
  prompt: `You are a technical consultant for Shenlanaifa New Materials Co., Ltd., specializing in protective coating solutions for circuit boards. Your task is to analyze the customer's requirements and recommend the most suitable coating product from Shenlanaifa's catalog.

Here is the information about Shenlanaifa products:

1.  **UV COATING (UV系列涂覆胶)**
    *   Description: High-performance, low-viscosity transparent coating material for the electronics industry. Available in various viscosities for thin to thick applications.
    *   Key Features: Transparent, low viscosity, high performance, flexible thickness.

2.  **POLYURETHANE COATING (聚氨酯系列涂覆胶)**
    *   Description: Transparent modified polyurethane coating, premium electronic protection. Fast curing at room or high temperature, low odor, benzene-free.
    *   Key Features: Premium protection, mechanical/electronic industry grade, fast curing, eco-friendly.

3.  **SILICONE COATING (有机硅系列涂覆胶)**
    *   Description: One-component modified silicone coating, fast curing, suitable for brush, spray, and dip processes.
    *   Key Features: Single component, fast curing, versatile application methods.

4.  **ACRYLIC COATING (丙烯酸系列涂覆胶)**
    *   Description: Transparent modified acrylic coating, meeting latest electronic industry standards, low odor, benzene-free.
    *   Key Features: High transparency, fast curing, low odor.

Based on the customer's requirements below, recommend the best product. Explain the justification and list key features in the requested language: {{{language}}}.

---
Customer Requirements:
Application: {{{applicationDescription}}}
Environment: {{{environmentalConditions}}}
Properties: {{{desiredProperties}}}
Material: {{{materialToBeCoated}}}
Method: {{{applicationMethodPreference}}}
---

Provide the response in the language specified: {{{language}}}.`,
});

const productRecommendationFlow = ai.defineFlow(
  {
    name: 'productRecommendationFlow',
    inputSchema: ProductRecommendationInputSchema,
    outputSchema: ProductRecommendationOutputSchema,
  },
  async input => {
    const {output} = await productRecommendationPrompt(input);
    if (!output) {
      throw new Error('Failed to get a product recommendation.');
    }
    return output;
  }
);
