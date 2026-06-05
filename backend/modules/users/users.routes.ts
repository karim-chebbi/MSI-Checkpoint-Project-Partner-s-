import usersController from "./users.controller";
import {RouteMetadata} from "../../types";
import {isAdminAuthenticated} from "../authentication/auth.middleware";

const usersRoutes: RouteMetadata[] = [
  {
    path: '/users',
    method: 'get',
    description: 'Get all users',
    handlers: [isAdminAuthenticated, usersController.getUsers],
  },
  {
    path: '/users/:id',
    method: 'get',
    description: 'Get user by ID',
    handlers: [isAdminAuthenticated, usersController.getUser],
  },
  {
    path: '/users/:id',
    method: 'put',
    description: 'Update user by ID',
    handlers: [isAdminAuthenticated, usersController.updateUser],
  },
  {
    path: '/users/:id',
    method: 'delete',
    description: 'Delete user by ID',
    handlers: [isAdminAuthenticated, usersController.deleteUser],
  }
]

export default usersRoutes;