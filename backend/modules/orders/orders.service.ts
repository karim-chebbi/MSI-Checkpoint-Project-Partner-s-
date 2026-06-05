import {IOrder, Order, OrderStatusEnum} from '../../schemas/order.schema';
import {User} from '../../schemas/user.schema';
import {BadRequestException, NotFoundException} from '../../utils/exceptions';
import {createChildLogger} from '../../logger';
import CartService from "../cart/cart.service";

class _OrderService {
  private logger = createChildLogger('OrderService');

  constructor() {
    this.createOrder = this.createOrder.bind(this);
    this.getOrderById = this.getOrderById.bind(this);
    this.getOrdersByUserId = this.getOrdersByUserId.bind(this);
    this.updateOrderStatus = this.updateOrderStatus.bind(this);
    this.getAllOrders = this.getAllOrders.bind(this);
  }

  async createOrder(userId: string, orderData: Partial<IOrder>): Promise<IOrder> {
    this.logger.info('Creating order for user', {userId});
    const user = await User.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const cart = await CartService.getCart(userId);
    if (!cart || cart.items.length === 0) {
      this.logger.error('Cart is empty', {userId});
      throw new BadRequestException('Cart is empty');
    }

    const order = new Order({
      ...orderData,
      user: user._id,
      items: cart.items.map(item => ({
        product: item.productId,
        quantity: item.quantity,
        price: item.price,
        subtotal: item.subtotal,
      })),
      subtotal: cart.totalAmount,
      totalAmount: cart.totalAmount + (orderData.shippingFee || 0),
      shippingFee: orderData.shippingFee || 0,
      status: OrderStatusEnum.PROCESSING,
    });

    await order.save();

    // Clear the cart after creating the order
    cart.items = [];
    cart.totalAmount = 0;
    await cart.save();

    return order;
  }

  async getOrderById(orderId: string): Promise<IOrder> {
    const order = await Order.findById(orderId).populate('items.productId');
    if (!order) {
      throw new NotFoundException('Order not found');
    }
    return order;
  }

  async getOrdersByUserId(userId: string): Promise<IOrder[]> {
    const orders = await Order.find({user: userId}).sort({createdAt: -1});
    return orders;
  }

  async updateOrderStatus(orderId: string, status: OrderStatusEnum): Promise<IOrder> {
    const order = await Order.findById(orderId);
    if (!order) {
      throw new NotFoundException('Order not found');
    }

    order.status = status;
    await order.save();
    return order;
  }

  async getAllOrders(): Promise<IOrder[]> {
    const orders = await Order.find().populate('items.product').populate('user').sort({createdAt: -1});
    return orders;
  }
}


const OrderService = new _OrderService();
export default OrderService;