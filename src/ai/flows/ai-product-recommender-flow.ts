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
      'Mô tả chi tiết về ứng dụng và ngành công nghiệp sản phẩm sẽ được sử dụng (ví dụ: linh kiện điện tử ô tô, thiết bị gia dụng trong môi trường ẩm ướt, bo mạch PCBA cần bảo vệ chống ăn mòn).'
    ),
  environmentalConditions: z
    .string()
    .describe(
      'Điều kiện môi trường mà sản phẩm sẽ phải đối mặt (ví dụ: nhiệt độ hoạt động từ -40°C đến 120°C, tiếp xúc với hóa chất, độ ẩm cao, tia UV, bụi bẩn, nước, muối).'
    ),
  desiredProperties: z
    .string()
    .describe(
      'Các đặc tính mong muốn của lớp phủ (ví dụ: trong suốt, khô nhanh, cách điện, chống mài mòn, thân thiện môi trường, độ nhớt thấp, bền cơ học cao).'
    ),
  materialToBeCoated: z
    .string()
    .describe('Vật liệu hoặc bề mặt cần được phủ (ví dụ: bo mạch in (PCB), linh kiện điện tử, kim loại, nhựa).'),
  applicationMethodPreference: z
    .string()
    .optional()
    .describe('Phương pháp thi công ưa thích (ví dụ: phun, nhúng, quét).'),
});
export type ProductRecommendationInput = z.infer<typeof ProductRecommendationInputSchema>;

const ProductRecommendationOutputSchema = z.object({
  recommendedProduct: z.string().describe('Tên sản phẩm sơn phủ được đề xuất.'),
  productCategory: z.enum(['UV', 'Polyurethane', 'Silicone', 'Acrylic']).describe('Loại danh mục sản phẩm được đề xuất.'),
  justification: z.string().describe('Giải thích chi tiết lý do tại sao sản phẩm này được đề xuất.'),
  keyFeatures: z.array(z.string()).describe('Danh sách các tính năng chính của sản phẩm được đề xuất.'),
  notes: z.string().optional().describe('Bất kỳ lưu ý hoặc cân nhắc bổ sung nào liên quan đến khuyến nghị.'),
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
  prompt: `Bạn là một chuyên gia tư vấn kỹ thuật cho Công ty TNHH Vật liệu mới Shenlanaifa, chuyên cung cấp các giải pháp sơn phủ bảo vệ bo mạch. Nhiệm vụ của bạn là phân tích yêu cầu của khách hàng và đề xuất sản phẩm sơn phủ phù hợp nhất từ danh mục sản phẩm của Shenlanaifa.

Dưới đây là thông tin chi tiết về các sản phẩm của Shenlanaifa:

1.  **KEO PHỦ UV (UV系列涂覆胶)**
    *   Mô tả: "Là vật liệu phủ trong suốt, độ nhớt thấp, hiệu suất cao, đáp ứng các yêu cầu môi nhất của ngành điện tử. Dòng UV có đầy đủ các loại sản phẩm với độ nhớt khác nhau, đáp ứng các quy trình khác nhau của khách hàng từ mảng mỏng đến dày."
    *   Đặc tính chính: Trong suốt, độ nhớt thấp, hiệu suất cao, cho ngành điện tử, thi công linh hoạt độ dày.

2.  **KEO POLYURETHANE (聚氨酯系列涂覆胶)**
    *   Mô tả: "Là dòng keo phủ polyurethane biến tính trong suốt và là vật liệu bảo vệ điện tử cao cấp đáp ứng được các yêu cầu khắt khe nhất của ngành công nghiệp điện tử và cơ khí. Đạt được quá trình đóng rắn nhanh ở nhiệt độ phòng và nhiệt độ cao, ít mùi và không chứa các thành phần thơm như benzen."
    *   Đặc tính chính: Trong suốt, bảo vệ điện tử cao cấp, ngành điện tử và cơ khí, đóng rắn nhanh (nhiệt độ phòng và nhiệt độ cao), ít mùi, không benzen.

3.  **KEO PHỦ SILICONE (有机硅系列涂覆胶)**
    *   Mô tả: "Là dòng keo phủ silicone biến tính một thành phần đáp ứng được các yêu cầu mới nhất của ngành công nghiệp điện tử và có thể đạt được quá trình đóng rắn nhanh ở nhiệt độ phòng và nhiệt độ cao. Sản phẩm này phù hợp với nhiều quy trình như QUET, PHUN và NHÚNG."
    *   Đặc tính chính: Một thành phần, đóng rắn nhanh (nhiệt độ phòng và nhiệt độ cao), cho ngành điện tử, phù hợp các phương pháp quét, phun, nhúng.

4.  **KEO PHỦ ACRYLIC (丙烯酸系列涂覆胶)**
    *   Mô tả: "Là dòng keo phủ acrylic biến tính trong suốt đáp ứng được các yêu cầu mới nhất của ngành công nghiệp điện tử và có thể đạt được quá trình đóng rắn nhanh ở nhiệt độ phòng và nhiệt độ cao. Sản phẩm này ít mùi và không chứa các thành phần thơm."
    *   Đặc tính chính: Trong suốt, đóng rắn nhanh (nhiệt độ phòng và nhiệt độ cao), cho ngành điện tử, ít mùi, không benzen.

Dựa trên thông tin sản phẩm trên và các yêu cầu của khách hàng dưới đây, hãy đề xuất sản phẩm phù hợp nhất. Giải thích chi tiết lý do và liệt kê các tính năng chính của sản phẩm được đề xuất. Nếu có, hãy cung cấp thêm bất kỳ lưu ý nào.

---
Yêu cầu của khách hàng:
Mô tả ứng dụng: {{{applicationDescription}}}
Điều kiện môi trường: {{{environmentalConditions}}}
Đặc tính mong muốn: {{{desiredProperties}}}
Vật liệu cần phủ: {{{materialToBeCoated}}}
Phương pháp thi công ưa thích: {{{applicationMethodPreference}}}
---

Hãy trả lời bằng tiếng Việt.`,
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
