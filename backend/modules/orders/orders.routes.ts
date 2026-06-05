import ordersController from './orders.controller';
import {RouteMetadata} from '../../types';
import {isAdminAuthenticated, isUserAuthenticated} from "../authentication/auth.middleware";

const ordersRoutes: RouteMetadata[] = [
  {
    path: '/orders',
    method: 'post',
    description: 'Create a new order',
    handlers: [isUserAuthenticated, ordersController.createOrder],
  },
  {
    path: '/orders',
    method: 'get',
    description: 'Get all orders for the current user',
    handlers: [isUserAuthenticated, ordersController.getOrders],
  },
  {
    path: '/orders/all',
    method: 'get',
    description: 'Get all orders (admin only)',
    handlers: [isAdminAuthenticated, ordersController.getAllOrders],
  },
  {
    path: '/orders/:id',
    method: 'get',
    description: 'Get order by ID',
    handlers: [isUserAuthenticated, ordersController.getOrder],
  },
  {
    path: '/orders/:id/status',
    method: 'put',
    description: 'Update order status by ID (admin only)',
    handlers: [isAdminAuthenticated, ordersController.updateOrderStatus],
  },
];

export default ordersRoutes;

