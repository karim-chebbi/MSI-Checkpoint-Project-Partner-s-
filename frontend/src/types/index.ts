export type ApiResponse<T = Record<string, any>> = {
  message?: string;
  data?: T;
  error?: string;
}

export type ProductCategoryNames =
  | 'ELECTRONICS'
  | 'PHOTOGRAPHY'
  | 'GAMING'
  | 'FITNESS'
  | 'HOME_APPLIANCES'
  | 'CLOTHING'
  | 'BEAUTY'
  | 'BOOKS'
  | 'SPORTS'
  | 'TOYS';

export type CartItemType = {
  productId: string;
  quantity: number;
  price: number;
  subtotal: number;
  name: string;
  images: string[]
}

export type UserCartType = {
  userId: string;
  items: CartItemType[];
  totalAmount: number;
  lastUpdated: Date;
}

export type ProductType = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategoryNames;
  images?: string[];
  stock: number;
  sku?: string;
  brand: string;
  specifications?: Record<string, any>;
  averageRating: number;
  isActive: boolean;
  discountPercentage?: number;
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
  ordersCount?: number;
}

export type CreateProductDto = {
  name: string;
  description: string;
  price: number;
  category: ProductCategoryNames;
  images?: string[];
  stock: number;
  sku?: string;
  brand: string;
  specifications?: Record<string, any>;
  averageRating?: number;
  isActive?: boolean;
  discountPercentage?: number;
}

export type ProductRatingType = {
  userId: string;
  productId: string;
  rating: number;
  review?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export type ProductsResponseType = {
  count: number;
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  results: ProductType[];
}

export type CustomProductsResponseType = ApiResponse<ProductType[]>

export type CartResponseType = {
  id: string; // Cart ID
  userId: string;
  items: CartItemType[];
  totalAmount: number;
  lastUpdated: Date;
}

export type AddToCartDto = {
  productId: string;
  quantity: number;
};

export type UpdateCartItemDto = {
  productId: string;
  quantity: number;
};

export type RemoveCartItemDto = {
  productId: string;
};

export type CheckoutDto = {
  userEmail: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
  shippingFee?: number;
  notes?: string;
};

export type CheckoutResponseType = {
  orderId: string;
  totalAmount: number;
  items: CartItemType[];
  paymentMethod: 'CREDIT_CARD' | 'PAYPAL' | 'BANK_TRANSFER';
  shippingAddress: string;
  billingAddress?: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  createdAt: Date;
};

export type OrderItem = {
  productId: string;
  product: ProductType;
  quantity: number;
  price: number;
  subtotal: number;
  _id: string;
}

export type OrderType = {
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  _id: string;
  userId: string;
  user: UserType;
  items: OrderItem[];
  shippingFee: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

export type UserAddressType = {
  id: string;
  userId: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export type UserType = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password?: string; // Optional for security reasons
  role: 'user' | 'admin';
  addresses?: UserAddressType[];
  createdAt?: Date;
  updatedAt?: Date;
  deletedAt?: Date;
};

export type CreateUserDto = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role?: 'user' | 'admin';
  phoneNumber?: string;
  addresses?: UserAddressType[];
}

export type UpdateUserDto = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  addresses?: UserAddressType[];
};

export type LoginResponseType = {
  user: UserType;
  token?: string; // Optional for authentication responses
}

export type LoginDto = {
  email: string;
  password: string;
};

export type UsersResponseType = {
  count: number;
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  results: UserType[];
}