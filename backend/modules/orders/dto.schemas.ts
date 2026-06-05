import {z} from 'zod';

export const CreateOrderSchema = z.object({
  userEmail: z.string().email(),
  shippingAddress: z.object({
    street: z.string(),
    city: z.string(),
    state: z.string(),
    postalCode: z.string(),
    country: z.string(),
  }),
  paymentMethod: z.string(),
  shippingFee: z.number().optional(),
  notes: z.string().optional(),
});

