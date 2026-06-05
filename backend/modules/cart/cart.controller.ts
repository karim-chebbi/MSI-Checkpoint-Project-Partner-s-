import {Response} from 'express';
import {UnifiedHandler} from '../../utils/unifiedHandler';
import {createChildLogger} from '../../logger';
import cartService from './cart.service';
import {AddToCartSchema, UpdateCartItemSchema} from './dto.schemas';
import {AuthenticatedRequest} from '../../types';

class CartController {
  private logger = createChildLogger('CartController');

  constructor() {
    this.logger.info('CartController initializing');
    this.getCart = this.getCart.bind(this);
    this.addToCart = this.addToCart.bind(this);
    this.updateCartItem = this.updateCartItem.bind(this);
    this.removeFromCart = this.removeFromCart.bind(this);
    this.clearCart = this.clearCart.bind(this);
    this.logger.info('CartController initialized');
  }

  async getCart(req: AuthenticatedRequest, res: Response) {
    const handler = new UnifiedHandler(req, res);
    const userId = req.user.userId;

    this.logger.info('Fetching cart for user', {userId});
    const cart = await cartService.getCartWithProductDetails(userId);

    return handler.sendSuccess(cart);
  }

  async addToCart(req: AuthenticatedRequest, res: Response) {
    const handler = new UnifiedHandler(req, res);
    const userId = req.user.userId;
    const rawData = handler.getBodyParams();

    // Validate and transform the data
    const validationResult = AddToCartSchema.safeParse(rawData);
    if (!validationResult.success) {
      this.logger.error('Invalid data sent for adding to cart', {errors: validationResult.error});
      return handler.sendValidationErrors('Invalid data sent for adding to cart', validationResult.error);
    }

    const validatedData = validationResult.data;
    this.logger.info('Adding item to cart', {userId, data: validatedData});
    const cart = await cartService.addToCart(userId, validatedData);

    return handler.sendSuccess(cart, 'Item added to cart successfully');
  }

  async updateCartItem(req: AuthenticatedRequest, res: Response) {
    const handler = new UnifiedHandler(req, res);
    const userId = req.user.userId;
    const {productId} = req.params;
    const rawData = handler.getBodyParams();

    // Validate and transform the data
    const validation = UpdateCartItemSchema.safeParse(rawData);
    if (!validation.success) {
      this.logger.error('Invalid data sent for updating cart item', {errors: validation.error});
      return handler.sendValidationErrors('Invalid data sent for updating cart item', validation.error);
    }

    const validatedData = validation.data;
    this.logger.info('Updating cart item', {userId, productId, data: validatedData});
    const cart = await cartService.updateCartItem(userId, productId, validatedData);

    return handler.sendSuccess(cart, 'Cart item updated successfully');
  }

  async removeFromCart(req: AuthenticatedRequest, res: Response) {
    const handler = new UnifiedHandler(req, res);
    const userId = req.user.userId;
    const {productId} = req.params;

    this.logger.info('Removing item from cart', {userId, productId});
    const cart = await cartService.removeFromCart(userId, productId);

    return handler.sendSuccess(cart, 'Item removed from cart successfully');
  }

  async clearCart(req: AuthenticatedRequest, res: Response) {
    const handler = new UnifiedHandler(req, res);
    const userId = req.user.userId;

    this.logger.info('Clearing cart', {userId});
    const cart = await cartService.clearCart(userId);

    return handler.sendSuccess(cart, 'Cart cleared successfully');
  }
}

// Export a singleton instance
const cartController = new CartController();
export default cartController;
