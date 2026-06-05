import {IProductRating, ProductRating} from '../../schemas/product_rating.schema';
import {createChildLogger} from '../../logger';

class ProductRatingService {
  private logger = createChildLogger('ProductRatingService');

  constructor() {
    this.logger.info('ProductRatingService initializing');
    this.addRating = this.addRating.bind(this);
    this.getRatingsByProductId = this.getRatingsByProductId.bind(this);
    this.getAverageRating = this.getAverageRating.bind(this);
    this.logger.info('ProductRatingService initialized');
  }

  async addRating(ratingData: Partial<IProductRating>): Promise<IProductRating> {
    this.logger.info('Adding rating', ratingData);
    const rating = new ProductRating(ratingData);
    return rating.save();
  }

  async getRatingsByProductId(productId: string): Promise<IProductRating[]> {
    this.logger.info('Fetching ratings for product', { productId });
    return ProductRating.find({ productId });
  }

  async getAverageRating(productId: string): Promise<number> {
    this.logger.info('Calculating average rating for product', { productId });
    const ratings = await this.getRatingsByProductId(productId);
    if (ratings.length === 0) return 0;

    const total = ratings.reduce((sum, rating) => sum + rating.rating, 0);
    return total / ratings.length;
  }
}

const productRatingService = new ProductRatingService();
export default productRatingService;
