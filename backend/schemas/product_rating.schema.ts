import mongoose, {Document, Schema} from 'mongoose';

export interface IProductRating extends Document {
  userId: string;
  productId: string;
  rating: number;
  review?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProductRatingSchema: Schema = new Schema({
  userId: { type: String, required: true },
  productId: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  review: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const ProductRating = mongoose.model<IProductRating>('Rating', ProductRatingSchema);

