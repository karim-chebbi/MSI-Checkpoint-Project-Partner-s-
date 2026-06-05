import axios, {type AxiosInstance, type AxiosRequestConfig} from 'axios';
import type {
  AddToCartDto,
  ApiResponse,
  CartResponseType,
  CheckoutDto,
  CreateProductDto,
  CreateUserDto,
  LoginDto,
  LoginResponseType,
  OrderType,
  ProductsResponseType,
  ProductType,
  RemoveCartItemDto,
  UsersResponseType,
  UserType
} from "../types";

class ApiService {
  private axiosInstance: AxiosInstance;

  constructor(baseUrl: string) {
    this.axiosInstance = axios.create({
      baseURL: baseUrl,
      timeout: 10000, // Adjust as needed
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include token if available
    this.axiosInstance.interceptors.request.use(
      // @ts-ignore
      (config: AxiosRequestConfig) => {
        const token = localStorage.getItem('token');
        if (token && config.headers) {
          config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );
  }

  private async request<T>(method: string, url: string, data: any = null, config: AxiosRequestConfig = {}): Promise<T> {
    try {
      const response = await this.axiosInstance.request<T>({
        method,
        url,
        data,
        ...config,
      });
      return response.data;
    } catch (error: any) {
      // Handle error globally here, e.g., display a notification
      console.error(`API request failed: ${error}`);
      throw error; // Re-throw to be caught by the component
    }
  }

  // Authentication
  register(data: CreateUserDto): Promise<ApiResponse<UserType>> {
    return this.request('POST', '/auth/register', data);
  }

  login(data: LoginDto): Promise<ApiResponse<LoginResponseType>> {
    return this.request('POST', '/auth/login', data);
  }

  validate(): Promise<any> {
    return this.request('GET', '/auth/validate');
  }

  // Users
  getUsers(): Promise<ApiResponse<UsersResponseType>> {
    return this.request('GET', '/users');
  }

  getAdmins(): Promise<ApiResponse<UsersResponseType>> {
    return this.request('GET', '/users');
  }

  getUser(id: string): Promise<ApiResponse<UserType>> {
    return this.request('GET', `/users/${id}`);
  }

  updateUser(id: string, data: any): Promise<ApiResponse<UserType>> {
    return this.request('PUT', `/users/${id}`, data);
  }

  deleteUser(id: string): Promise<ApiResponse> {
    return this.request('DELETE', `/users/${id}`);
  }

  // Products
  getProducts(): Promise<ApiResponse<ProductsResponseType>> {
    return this.request('GET', '/products');
  }

  getPopularProducts(): Promise<ApiResponse<ProductType[]>> {
    return this.request('GET', '/products/popular');
  }

  getNewProducts(): Promise<ApiResponse<ProductType[]>> {
    return this.request('GET', '/products/new');
  }

  getProduct(id: string): Promise<ApiResponse<ProductType>> {
    return this.request('GET', `/products/${id}`);
  }

  createProduct(data: CreateProductDto): Promise<ApiResponse<ProductType>> {
    return this.request('POST', '/products', data);
  }

  updateProduct(id: string, data: Partial<ProductType>): Promise<ApiResponse<ProductType>> {
    return this.request('PUT', `/products/${id}`, data);
  }

  deleteProduct(id: string): Promise<ApiResponse> {
    return this.request('DELETE', `/products/${id}`);
  }

  getProductRatings(id: string): Promise<any> {
    return this.request('GET', `/products/${id}/ratings`);
  }

  addProductRating(id: string, data: any): Promise<any> {
    return this.request('POST', `/products/${id}/ratings`, data);
  }

  // Cart
  getUserCart(): Promise<ApiResponse<CartResponseType>> {
    return this.request('GET', '/cart');
  }

  addItemToCart(data: AddToCartDto): Promise<ApiResponse<CartResponseType>> {
    return this.request('POST', '/cart/items', data);
  }

  updateCartItem(productId: string, quantity: number): Promise<any> {
    return this.request('PUT', `/cart/items/${productId}`, {productId, quantity});
  }

  deleteCartItem(data: RemoveCartItemDto): Promise<ApiResponse> {
    return this.request('DELETE', `/cart/items/${data.productId}`);
  }

  clearCart(): Promise<ApiResponse> {
    return this.request('DELETE', '/cart');
  }

  // Orders
  createOrder(data: CheckoutDto): Promise<ApiResponse<any>> {
    return this.request('POST', '/orders', data);
  }

  getOrders(): Promise<ApiResponse<OrderType[]>> {
    return this.request('GET', '/orders');
  }

  getAllOrders(): Promise<ApiResponse<OrderType[]>> {
    return this.request('GET', '/orders/all');
  }

  getOrder(id: string): Promise<ApiResponse<OrderType>> {
    return this.request('GET', `/orders/${id}`);
  }
}

const getApiBaseUrl = () => {
  const envUrl = import.meta.env.REACT_APP_API_BASE_URL;
  if (envUrl) {
    return envUrl;
  }

  const isHeroku = window.location.hostname.includes('herokuapp.com');
  if (isHeroku) {
    return 'https://gmc-ecommerce-af5b253c9bbc.herokuapp.com/api/v1';
  }

  return 'http://localhost:4000/api/v1';
}

const apiService = new ApiService(getApiBaseUrl());
export default apiService;