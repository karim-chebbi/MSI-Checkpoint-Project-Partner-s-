import {z} from 'zod';

export const AddToCartSchema = z.strictObject({
  productId: z.string(),
  quantity: z.number().min(1),
});

export const UpdateCartItemSchema = z.object({
  quantity: z.number().min(0),
});

export type AddToCartDto = z.infer<typeof AddToCartSchema>;
export type UpdateCartItemDto = z.infer<typeof UpdateCartItemSchema>;
