import express from "express";

import usersRoutes from "./modules/users/users.routes";
import authRoutes from "./modules/authentication/auth.routes";
import productsRoutes from "./modules/products/products.routes";
import cartRoutes from "./modules/cart/cart.routes";
import ordersRoutes from "./modules/orders/orders.routes";

import {RouteMetadata} from "./types";

const apiRouter = express.Router();

// Combine all routes into a single array
const allRoutes = [
  ...authRoutes,
  ...usersRoutes,
  ...productsRoutes,
  ...cartRoutes,
  ...ordersRoutes,
] as RouteMetadata[];

// Handle Basic API Route
apiRouter.get('/', (req, res) => {
  const baseUrl = '/api/v1';
  res.status(200).json({
    message: 'Welcome to the API! Available routes:',
    author: 'Ken Ovienadu',
    baseUrl,
    routesCount: allRoutes.length,
    routes: allRoutes.map(route => ({
      path: route.path,
      method: route.method.toUpperCase(),
      description: route.description || 'No description provided',
      authenticationRequired: route.handlers.some(handler => handler.name === 'isUserAuthenticated' || handler.name === 'isAdminAuthenticated'),
    }))
  })
})

// Register all routes dynamically
allRoutes.forEach((route: RouteMetadata) => {
  const { path, method, handlers } = route;
  const supportedMethods = ['get', 'post', 'put', 'delete'];

  if (supportedMethods.includes(method)) {
    apiRouter[method](path, ...handlers);
  }
});

export default apiRouter;