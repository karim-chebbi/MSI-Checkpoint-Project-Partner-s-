import {Types} from 'mongoose';
import {Cart, ICart} from '../../schemas/cart.schema';
import {Product} from '../../schemas/product.schema';
import {AddToCartDto, UpdateCartItemDto} from './dto.schemas';
import {createChildLogger} from '../../logger';
import {NotFoundException} from '../../utils/exceptions';

class CartService {
  private logger = createChildLogger('CartService');

  constructor() {
    this.logger.info('CartService initializing');
    this.getCart = this.getCart.bind(this);
    this.getCartWithProductDetails = this.getCartWithProductDetails.bind(this);
    this.addToCart = this.addToCart.bind(this);
    this.updateCartItem = this.updateCartItem.bind(this);
    this.removeFromCart = this.removeFromCart.bind(this);
    this.clearCart = this.clearCart.bind(this);
    this.calculateCartTotal = this.calculateCartTotal.bind(this);
    this.logger.info('CartService initialized');
  }

  async getCart(userId: string): Promise<ICart> {
    let cart = await Cart.findOne({userId});

    if (!cart) {
      cart = await Cart.create({
        userId,
        items: [],
        totalAmount: 0,
      });
    }

    return cart;
  }

  async getCartWithProductDetails(userId: string): Promise<ICart> {
    const cart = await this.getCart(userId);

    // Populate product details for each cart item
    const populatedItems = await Promise.all(
      cart.items.map(async (item) => {
        const product = await Product.findById(item.productId);
        if (!product) {
          return null;
        }

        return {
          // @ts-ignore
          cartItemId: item._id,
          name: product.name,
          productId: product._id,
          quantity: item.quantity,
          price: product.price,
          subtotal: item.subtotal,
          images: product.images,
          category: product.category,
          description: product.description,
          isActive: product.isActive,
        };
      })
    );

    return {
      ...cart.toObject(),
      items: populatedItems,
    };
  }

  async addToCart(userId: string, dto: AddToCartDto): Promise<ICart> {
    const cart = await this.getCart(userId);

    // Verify the product exists and is active
    const product = await Product.findOne({
      _id: dto.productId,
      isActive: true,
    });

    if (!product) {
      throw new NotFoundException('Product not found or is not available');
    }

    // Check if the product is already in the cart
    const existingItemIndex = cart.items.findIndex(
      item => item.productId.toString() === dto.productId
    );

    if (existingItemIndex > -1) {
      // Update quantity if product exists
      cart.items[existingItemIndex].quantity += dto.quantity;
    } else {
      // Add new item if product doesn't exist in the cart
      cart.items.push({
        // @ts-ignore
        productId: new Types.ObjectId(dto.productId),
        quantity: dto.quantity,
        price: product.price,
        subtotal: product.price * dto.quantity,
      });
    }

    // Update total amount
    cart.totalAmount = await this.calculateCartTotal(cart);

    await cart.save();
    return cart;
  }

  async updateCartItem(userId: string, productId: string, dto: UpdateCartItemDto): Promise<ICart> {
    const cart = await this.getCart(userId);

    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      throw new NotFoundException('Item not found in cart');
    }

    if (dto.quantity === 0) {
      // Remove item if quantity is 0
      cart.items.splice(itemIndex, 1);
    } else {
      // Update quantity
      cart.items[itemIndex].quantity = dto.quantity;
      // Update subtotal
      cart.items[itemIndex].subtotal = cart.items[itemIndex].price * dto.quantity;
    }

    // Update total amount
    cart.totalAmount = await this.calculateCartTotal(cart);

    await cart.save();
    return cart;
  }

  async removeFromCart(userId: string, productId: string): Promise<ICart> {
    const cart = await this.getCart(userId);

    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      throw new NotFoundException('Item not found in cart');
    }

    cart.items.splice(itemIndex, 1);
    cart.totalAmount = await this.calculateCartTotal(cart);

    await cart.save();
    return cart;
  }

  async clearCart(userId: string): Promise<ICart> {
    const cart = await this.getCart(userId);
    cart.items = [];
    cart.totalAmount = 0;

    await cart.save();
    return cart;
  }

  private async calculateCartTotal(cart: ICart): Promise<number> {
    if (cart.items.length === 0) {
      return 0;
    }

    // Get all product IDs from cart items
    const productIds = cart.items.map(item => item.productId);

    // Fetch all products in a single query
    const products = await Product.find({_id: {$in: productIds}});

    // Create a map of product IDs to prices for a quick lookup
    const productPrices = new Map(
      // @ts-ignore
      products.map(product => [product._id?.toString(), product.price])
    );

    // Calculate the total using the price map
    const total = cart.items.reduce((sum, item) => {
      const price = productPrices.get(item.productId.toString()) || 0;
      return sum + (price * item.quantity);
    }, 0);

    this.logger.info('Calculating cart total', {cartTotal: total});

    return Number(total.toFixed(2));
  }
}

// Export a singleton instance
const cartService = new CartService();
export default cartService;
