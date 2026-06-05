import {Request, Response} from "express";
import unifyHandler from "../../utils/unifiedHandler";
import userService from "./user.service";
import {createChildLogger} from '../../logger'
import {UpdateUserDtoSchema} from "./dto.schemas";

class UsersController {
  private logger = createChildLogger('UsersController');

  constructor() {
    this.logger.info('UsersController initializing');
    this.createUser = this.createUser.bind(this);
    this.getUser = this.getUser.bind(this);
    this.getUsers = this.getUsers.bind(this);
    this.updateUser = this.updateUser.bind(this);
    this.deleteUser = this.deleteUser.bind(this);
    this.logger.info('UsersController initialized');
  }

  async createUser(req: Request, res: Response) {
    const handler = unifyHandler(req,res);
    const userData = handler.getBodyParams()

    this.logger.info('Creating user record', userData);
    const user = await userService.registerUser(userData);

    this.logger.info('User created successfully', { id: user.id, email: user.email })
    return handler.sendSuccess(user.data());
  }

  async getUser(req: Request, res: Response) {
    const handler = unifyHandler(req,res);
    const id = handler.getPathParam('id');

    this.logger.info('Attempting to fetch user data', { id });
    const user = await userService.getUserById(id);

    this.logger.info('User retrieved successfully', { id: user.id, email: user.email })
    return handler.sendSuccess({ user: user.data() });
  }

  async getUsers(req: Request, res: Response) {
    const handler = unifyHandler(req,res);
    const result = await userService.getAllUsers({
      limit: parseInt(handler.getQueryParam('limit', '20')),
      page: parseInt(handler.getQueryParam('page', '1')),
      search: handler.getQueryParam('search'),
      role: handler.getQueryParam('role', 'user')
    });
    return handler.sendSuccess(result, 'Users retrieved successfully')
  }

  async updateUser(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const id = handler.getPathParam('id');
    const updateData = handler.getBodyParams();
    const validationResult = UpdateUserDtoSchema.safeParse(updateData);
    if (!validationResult.success) {
      this.logger.error('Invalid data sent for user update', {id, errors: validationResult.error});
      return handler.sendBadRequest('Invalid data sent for user update', validationResult.error);
    }

    this.logger.info('Updating user', {id});
    const user = await userService.updateUser(id, updateData);

    this.logger.info('User updated successfully', {id: user.id, email: user.email})
    return handler.sendSuccess(user.data());
  }

  async deleteUser(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const id = handler.getPathParam('id');

    this.logger.info('Deleting user', {id});
    await userService.deleteUser(id);

    this.logger.info('User deleted successfully', {id});
    return handler.sendSuccess({message: 'User deleted successfully'});
  }
}

const controllerInstance = new UsersController();

export default controllerInstance;