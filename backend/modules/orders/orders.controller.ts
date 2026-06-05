import {Request, Response} from 'express';
import unifyHandler from '../../utils/unifiedHandler';
import {createChildLogger} from '../../logger';
import OrderService from './orders.service';
import UserService from "../users/user.service";
import {CreateOrderSchema} from './dto.schemas';

class OrdersController {
  private logger = createChildLogger('OrdersController');
  private orderService = OrderService;

  constructor() {
    this.logger.info('OrdersController initializing');
    this.createOrder = this.createOrder.bind(this);
    this.getOrder = this.getOrder.bind(this);
    this.getOrders = this.getOrders.bind(this);
    this.updateOrderStatus = this.updateOrderStatus.bind(this);
    this.getAllOrders = this.getAllOrders.bind(this);
    this.logger.info('OrdersController initialized');
  }

  async createOrder(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const body = handler.getBodyParams();
    const validationResult = CreateOrderSchema.safeParse(body);

    if (!validationResult.success) {
      this.logger.error('Invalid order data', {errors: validationResult.error});
      return handler.sendValidationErrors('Invalid order data', validationResult.error);
    }

    this.logger.info('Creating order');
    const {userEmail, ...dto} = validationResult.data;
    const user = await UserService.getUserByEmail(userEmail);
    if (!user) {
      this.logger.error('User not found', {email: userEmail});
      return handler.sendBadRequest('User not found');
    }

    const userData = user.data();
    const order = await this.orderService.createOrder(userData.id, dto);

    this.logger.info('Order created successfully', {id: order.id});
    return handler.sendSuccess(order);
  }

  async getOrder(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const id = handler.getPathParam('id');

    this.logger.info('Fetching order', {id});
    const order = await this.orderService.getOrderById(id);

    this.logger.info('Order retrieved successfully', {id});
    return handler.sendSuccess(order);
  }

  async getOrders(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const user = handler.getAuthenticatedUser();

    this.logger.info('Fetching orders for user', {userId: user.userId});
    const orders = await this.orderService.getOrdersByUserId(user.userId);

    this.logger.info('Orders retrieved successfully');
    return handler.sendSuccess(orders);
  }

  async getAllOrders(req: Request, res: Response) {
    const handler = unifyHandler(req, res);

    this.logger.info('Fetching all orders');
    const orders = await this.orderService.getAllOrders();

    this.logger.info('All orders retrieved successfully');
    return handler.sendSuccess(orders);
  }

  async updateOrderStatus(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const id = handler.getPathParam('id');
    const {status} = handler.getBodyParams();

    this.logger.info('Updating order status', {id, status});
    const order = await this.orderService.updateOrderStatus(id, status);

    this.logger.info('Order status updated successfully', {id});
    return handler.sendSuccess(order);
  }
}

export default new OrdersController();
