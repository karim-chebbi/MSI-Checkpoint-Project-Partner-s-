import mongoose, {Document, Schema} from 'mongoose';

export interface IProduct extends Document {
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  stock: number;
  sku: string;
  brand: string;
  specifications: Record<string, any>;
  averageRating: number;
  isActive: boolean;
  discountPercentage?: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export interface IProductWithId extends IProduct {
  id: string;

  data(): IProductWithId;
}

const productSchema = new Schema<IProductWithId>({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    required: true,
    index: true
  },
  images: [{
    type: String,
    required: true
  }],
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0
  },
  sku: {
    type: String,
    required: true,
    unique: true
  },
  brand: {
    type: String,
    required: true,
    trim: true
  },
  specifications: {
    type: Map,
    of: Schema.Types.Mixed,
    default: {}
  },
  averageRating: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  discountPercentage: {
    type: Number,
    min: 0,
    max: 100
  },
  deletedAt: {
    type: Date,
    default: null,
    required: false
  },
}, {
  timestamps: true
});

// Index for search optimization
productSchema.index({ name: 'text', description: 'text' });

productSchema.methods.data = function (): IProductWithId {
  const product = this.toObject() as IProductWithId;
  product.id = this._id.toString();
  return product;
}

export const Product = mongoose.model<IProductWithId>('Product', productSchema);

