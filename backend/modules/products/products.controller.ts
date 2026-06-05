import {Request, Response} from 'express';
import unifyHandler from '../../utils/unifiedHandler';
import {createChildLogger} from '../../logger';
import productService from './product.service';
import productRatingService from "./product_rating.service";
import {AddProductRatingSchema, CreateProductDto, CreateProductSchema, UpdateProductSchema} from "./dto.schemas";

class ProductsController {
  private logger = createChildLogger('ProductsController');

  constructor() {
    this.logger.info('ProductsController initializing');
    this.createProduct = this.createProduct.bind(this);
    this.getProduct = this.getProduct.bind(this);
    this.updateProduct = this.updateProduct.bind(this);
    this.deleteProduct = this.deleteProduct.bind(this);
    this.getProducts = this.getProducts.bind(this);
    this.addProductRating = this.addProductRating.bind(this);
    this.getProductRatings = this.getProductRatings.bind(this);
    this.getPopularProducts = this.getPopularProducts.bind(this);
    this.getNewProducts = this.getNewProducts.bind(this);
    this.logger.info('ProductsController initialized');
  }

  async createProduct(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const productData = handler.getBodyParams<CreateProductDto>();
    const validationResult = CreateProductSchema.safeParse(productData);
    if (!validationResult.success) {
      this.logger.error('Invalid product data', {errors: validationResult.error});
      return handler.sendValidationErrors('Invalid product data', validationResult.error);
    }

    this.logger.info('Creating product', productData);
    const product = await productService.createProduct(validationResult.data);

    this.logger.info('Product created successfully', { id: product.id });
    return handler.sendSuccess(product);
  }

  async getProduct(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const id = handler.getPathParam('id');

    this.logger.info('Fetching product', { id });
    const product = await productService.getProductById(id);

    this.logger.info('Product retrieved successfully', { id });
    return handler.sendSuccess(product);
  }

  async updateProduct(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const id = handler.getPathParam('id');
    const validationResult = UpdateProductSchema.safeParse(req.body);
    if (!validationResult.success) {
      this.logger.error(`Invalid data sent for product update`, {id});
      return handler.sendValidationErrors('Invalid data sent for product update', validationResult.error);
    }

    this.logger.info('Updating product', { id });
    const product = await productService.updateProduct(id, validationResult.data);

    this.logger.info('Product updated successfully', { id });
    return handler.sendSuccess(product);
  }

  async deleteProduct(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const id = handler.getPathParam('id');

    this.logger.info('Deleting product', { id });
    await productService.deleteProduct(id);

    this.logger.info('Product deleted successfully', { id });
    return handler.sendSuccess({ message: 'Product deleted successfully' });
  }

  async getProducts(req: Request, res: Response) {
    const handler = unifyHandler(req, res);

    this.logger.info('Fetching all products');
    const limit = handler.getQueryParam('limit') ? parseInt(handler.getQueryParam('limit')!, 10) : 20;
    const search = handler.getQueryParam('search') || '';
    const category = handler.getQueryParam('category') || '';
    const page = handler.getQueryParam('page') ? parseInt(handler.getQueryParam('page')!, 10) : 1;
    const results = await productService.getProducts({
      limit,
      page,
      search,
      category
    });

    this.logger.info('Products retrieved successfully');
    return handler.sendSuccess(results);
  }

  async getPopularProducts(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const limit = handler.getQueryParam('limit') ? parseInt(handler.getQueryParam('limit')!, 10) : 10;

    this.logger.info('Fetching popular products', {limit});
    const products = await productService.getPopularProducts(limit);

    this.logger.info('Popular products retrieved successfully');
    return handler.sendSuccess(products);
  }

  async getNewProducts(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const limit = handler.getQueryParam('limit') ? parseInt(handler.getQueryParam('limit')!, 10) : 10;

    this.logger.info('Fetching new products', {limit});
    const products = await productService.getNewProducts(limit);

    this.logger.info('New products retrieved successfully');
    return handler.sendSuccess(products);
  }

  async addProductRating(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const productId = handler.getPathParam('id');
    const ratingData = handler.getBodyParams();
    const validationResult = AddProductRatingSchema.safeParse(ratingData);
    if (!validationResult.success) {
      this.logger.error('Invalid rating data', { errors: validationResult.error });
      return handler.sendValidationErrors('Invalid rating data', validationResult.error);
    }

    this.logger.info('Adding rating for product', { productId, ratingData });
    const rating = await productRatingService.addRating({ ...ratingData, productId });
    const averageRating = await productRatingService.getAverageRating(productId);

    this.logger.info('Updating product average rating', { productId, averageRating });
    await productService.updateProduct(productId, { averageRating });

    this.logger.info('Rating added successfully', { productId, ratingId: rating.id });
    return handler.sendSuccess(rating, 'Rating added successfully');
  }

  async getProductRatings(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const productId = handler.getPathParam('id');

    this.logger.info('Fetching ratings for product', { productId });
    const ratings = await productRatingService.getRatingsByProductId(productId);

    this.logger.info('Ratings retrieved successfully', { productId });
    return handler.sendSuccess(ratings);
  }
}

const controllerInstance = new ProductsController();
export default controllerInstance;
