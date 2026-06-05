import {useDispatch, useSelector} from "react-redux";
import apiService from "../services/ApiService.ts";
import type {RootState} from "../store";
import {ProductActions} from "../store/product_slice.ts";

const {setProducts, setNewProducts, setPopularProducts, setLoading, setError} = ProductActions;

const useProducts = () => {
  const dispatch = useDispatch();
  const productsData = useSelector((state: RootState) => state.products);
  const {
    loading: loadingProducts,
    error: productsError,
    products,
    newProducts,
    popularProducts
  } = productsData;

  const fetchProducts = async () => {
    dispatch(setLoading(true));
    try {
      const response = await apiService.getProducts();
      if (response.data) {
        dispatch(setProducts(response.data));
      }
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Error fetching products';
      dispatch(setError(errorMessage));
      console.error('Error fetching products:', error);
    } finally {
      dispatch(setLoading(false));
    }
  };

  const fetchNewProducts = async () => {
    dispatch(setLoading(true));
    try {
      const response = await apiService.getNewProducts();
      dispatch(setNewProducts(response?.data || []));
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Error fetching new products';
      console.error(errorMessage, error);
    } finally {
      dispatch(setLoading(false));
    }
  }

  const fetchPopularProducts = async () => {
    dispatch(setLoading(true));
    try {
      const response = await apiService.getPopularProducts();
      dispatch(setPopularProducts(response?.data || []));
    } catch (error: any) {
      const errorMessage = error.response?.data?.error || 'Error fetching popular products';
      console.error(errorMessage, error);
    } finally {
      dispatch(setLoading(false));
    }
  }

  return {
    fetchProducts,
    fetchNewProducts,
    fetchPopularProducts,
    loadingProducts,
    productsError,
    products,
    newProducts,
    popularProducts
  }
}

export default useProducts;