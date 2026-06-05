import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type {CartItemType, CartResponseType} from '../types';

interface CartState {
  id: string | null;
  items: (CartItemType & { name: string; images?: string[] })[];
  totalAmount: number;
  loading: boolean;
  isUpdating: boolean;
  error: string | null;
}

const initialState: CartState = {
  id: null,
  items: [],
  totalAmount: 0,
  loading: false,
  isUpdating: false,
  error: null,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    setCart: (state, action: PayloadAction<CartResponseType>) => {
      state.id = action.payload.id;
      state.items = action.payload.items;
      state.totalAmount = action.payload.totalAmount;
    },
    setIsUpdating: (state, action: PayloadAction<boolean>) => {
      state.isUpdating = action.payload;
    },
    addItem: (state, action: PayloadAction<CartItemType & { name: string; images?: string[] }>) => {
      const existingItem = state.items.find(item => item.productId === action.payload.productId);
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
        existingItem.subtotal = existingItem.quantity * existingItem.price;
      } else {
        state.items.push(action.payload);
      }
      state.totalAmount = state.items.reduce((total, item) => total + item.subtotal, 0);
    },
    updateItemQuantity: (state, action: PayloadAction<{ productId: string; quantity: number }>) => {
      const item = state.items.find(item => item.productId === action.payload.productId);
      if (item) {
        item.quantity = action.payload.quantity;
        item.subtotal = item.quantity * item.price;
        state.totalAmount = state.items.reduce((total, item) => total + item.subtotal, 0);
      }
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.productId !== action.payload);
      state.totalAmount = state.items.reduce((total, item) => total + item.subtotal, 0);
    },
    clearCart: (state) => {
      state.id = null;
      state.items = [];
      state.totalAmount = 0;
    },
  },
});

export const CartActions = cartSlice.actions;

export default cartSlice.reducer;
