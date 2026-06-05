import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type {ProductCategoryNames, ProductsResponseType, ProductType} from '../types';

interface ProductState {
  products: ProductType[];
  popularProducts: ProductType[];
  newProducts: ProductType[];
  selectedProduct: ProductType | null;
  totalProducts: number;
  currentPage: number;
  totalPages: number;
  itemsPerPage: number;
  loading: boolean;
  error: string | null;
  filters: {
    category?: ProductCategoryNames;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
  };
}

const initialState: ProductState = {
  products: [],
  popularProducts: [],
  newProducts: [],
  selectedProduct: null,
  totalProducts: 0,
  currentPage: 1,
  totalPages: 1,
  itemsPerPage: 10,
  loading: false,
  error: null,
  filters: {},
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setProducts: (state, action: PayloadAction<ProductsResponseType>) => {
      state.products = action.payload.results;
      state.totalProducts = action.payload.count;
      state.currentPage = action.payload.currentPage;
      state.totalPages = action.payload.totalPages;
      state.itemsPerPage = action.payload.itemsPerPage;
    },
    setPopularProducts: (state, action: PayloadAction<ProductType[]>) => {
      state.popularProducts = action.payload;
    },
    setNewProducts: (state, action: PayloadAction<ProductType[]>) => {
      state.newProducts = action.payload;
    },
    setSelectedProduct: (state, action: PayloadAction<ProductType | null>) => {
      state.selectedProduct = action.payload;
    },
    updateProduct: (state, action: PayloadAction<ProductType>) => {
      const index = state.products.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.products[index] = action.payload;
      }
      if (state.selectedProduct?.id === action.payload.id) {
        state.selectedProduct = action.payload;
      }
    },
    setFilters: (state, action: PayloadAction<ProductState['filters']>) => {
      state.filters = action.payload;
    },
    clearFilters: (state) => {
      state.filters = {};
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
  },
});

export const ProductActions = productSlice.actions;

export default productSlice.reducer;
