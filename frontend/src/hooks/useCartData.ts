import {useDispatch, useSelector} from "react-redux";
import type {RootState} from "../store";
import {CartActions} from "../store/cart_slice.ts";
import ApiService from "../services/ApiService.ts";
import type {CartResponseType} from "../types";

const useCartData = () => {
  const {isUpdating, loading, items, totalAmount} = useSelector((state: RootState) => state.cart)
  const dispatch = useDispatch();

  const refreshCart = async () => {
    try {
      dispatch(CartActions.setLoading(true));
      const response = await ApiService.getUserCart();
      const data = response.data as CartResponseType;
      dispatch(CartActions.setCart(data || null));
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Error fetching cart data';
      dispatch(CartActions.setError(errorMessage));
      console.error('Error fetching cart data:', error);
    } finally {
      dispatch(CartActions.setLoading(false));
    }
  }

  const isItemInCart = (productId: string) => {
    return items.some(item => item.productId === productId);
  }

  return {
    isUpdating,
    loading,
    items,
    totalAmount,
    isItemInCart,
    refreshCart,
  }
}

export default useCartData