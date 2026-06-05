import productsController from './products.controller';
import {RouteMetadata} from '../../types';
import {isAdminAuthenticated, isUserAuthenticated} from "../authentication/auth.middleware";

const productsRoutes: RouteMetadata[] = [
  {
    path: '/products',
    method: 'get',
    description: 'Get all products',
    handlers: [productsController.getProducts],
  },
  {
    path: '/products/popular',
    method: 'get',
    description: 'Get popular products',
    handlers: [productsController.getPopularProducts],
  },
  {
    path: '/products/new',
    method: 'get',
    description: 'Get new products',
    handlers: [productsController.getNewProducts],
  },
  {
    path: '/products/:id',
    method: 'get',
    description: 'Get product by ID',
    handlers: [productsController.getProduct],
  },
  {
    path: '/products',
    method: 'post',
    description: 'Create a new product',
    handlers: [isAdminAuthenticated, productsController.createProduct],
  },
  {
    path: '/products/:id',
    method: 'put',
    description: 'Update product by ID',
    handlers: [isAdminAuthenticated, productsController.updateProduct],
  },
  {
    path: '/products/:id',
    method: 'delete',
    description: 'Delete product by ID',
    handlers: [isAdminAuthenticated, productsController.deleteProduct],
  },
  {
    path: '/products/:id/ratings',
    method: 'post',
    description: 'Add a rating to a product',
    handlers: [isUserAuthenticated, productsController.addProductRating],
  },
  {
    path: '/products/:id/ratings',
    method: 'get',
    description: 'Get ratings for a product',
    handlers: [productsController.getProductRatings],
  }
];

export default productsRoutes;
