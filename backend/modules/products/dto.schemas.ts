import {z} from "zod/v4";
import {ProductCategoryNames} from "./categories";

export const CreateProductSchema = z.strictObject({
  name: z.string().min(1, "Product name is required"),
  description: z.string().min(1, "Description is required"),
  price: z.number().positive("Price must be a positive number"),
  category: z.enum(Object.values(ProductCategoryNames), "Category is required"),
  images: z.array(z.url()).optional(),
  stock: z.number().int().nonnegative("Stock must be a non-negative integer"),
  sku: z.string().min(1, "SKU is required").optional(),
  brand: z.string().min(1, "Brand is required"),
  specifications: z.record(z.string(), z.any()).optional(),
  averageRating: z.number().min(0).max(5).default(0).optional(),
  isActive: z.boolean().default(true),
  discountPercentage: z.number().min(0).max(100).optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
  deletedAt: z.date().optional()
});

export const UpdateProductSchema = CreateProductSchema.partial();

export const AddProductRatingSchema = z.strictObject({
  userId: z.string().min(1, "User ID is required"),
  productId: z.string().min(1, "Product ID is required"),
  rating: z.number().int().min(1).max(5, "Rating must be between 1 and 5"),
  review: z.string().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export type CreateProductDto = z.infer<typeof CreateProductSchema>;
export type UpdateProductDto = z.infer<typeof UpdateProductSchema>;
export type AddProductRatingDto = z.infer<typeof AddProductRatingSchema>;