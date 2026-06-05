import authController from "./auth.controller";
import {RouteMetadata} from "../../types";

const authRoutes: RouteMetadata[] = [
  {
    path: '/auth/register',
    method: 'post',
    description: 'Register a new user',
    handlers: [authController.register],
  },
  {
    path: '/auth/login',
    method: 'post',
    description: 'Authenticate user and get token',
    handlers: [authController.login],
  },
  {
    path: '/auth/validate',
    method: 'get',
    description: 'Validate authentication token',
    handlers: [authController.validateToken],
  }
]

export default authRoutes;
