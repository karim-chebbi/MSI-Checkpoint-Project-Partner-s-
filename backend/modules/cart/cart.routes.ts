import cartController from './cart.controller';
import {RouteMetadata} from '../../types';
import {isUserAuthenticated} from '../authentication/auth.middleware';

const cartRoutes: RouteMetadata[] = [
  {
    path: '/cart',
    method: 'get',
    handlers: [isUserAuthenticated, cartController.getCart],
    description: 'Get user cart',
  },
  {
    path: '/cart/items',
    method: 'post',
    handlers: [isUserAuthenticated, cartController.addToCart],
    description: 'Add item to cart',
  },
  {
    path: '/cart/items/:productId',
    method: 'put',
    handlers: [isUserAuthenticated, cartController.updateCartItem],
    description: 'Update cart item quantity',
  },
  {
    path: '/cart/items/:productId',
    method: 'delete',
    handlers: [isUserAuthenticated, cartController.removeFromCart],
    description: 'Remove item from cart',
  },
  {
    path: '/cart',
    method: 'delete',
    handlers: [isUserAuthenticated, cartController.clearCart],
    description: 'Clear entire cart',
  },
];

export default cartRoutes;
