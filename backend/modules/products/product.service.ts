import {IProduct, Product} from '../../schemas/product.schema';
import {createChildLogger} from '../../logger';
import {NotFoundException} from "../../utils/exceptions";
import {generateProductSKU} from '../../utils';
import {CreateProductDto} from "./dto.schemas";

class ProductService {
  private logger = createChildLogger('ProductService');

  constructor() {
    this.logger.info('ProductService initializing');
    this.createProduct = this.createProduct.bind(this);
    this.getProductById = this.getProductById.bind(this);
    this.updateProduct = this.updateProduct.bind(this);
    this.deleteProduct = this.deleteProduct.bind(this);
    this.getProducts = this.getProducts.bind(this);
    this.getProductsCount = this.getProductsCount.bind(this);
    this.getPopularProducts = this.getPopularProducts.bind(this);
    this.getNewProducts = this.getNewProducts.bind(this);
    this.logger.info('ProductService initialized');
  }

  async createProduct(productData: CreateProductDto): Promise<IProduct> {
    this.logger.info('Creating product', productData);
    productData.sku = generateProductSKU(productData.name!, productData.category!);
    const product = new Product(productData);
    await product.save();
    return product.data();
  }

  async getProductById(productId: string): Promise<IProduct> {
    const product = await Product.findById(productId);
    if (!product || product.deletedAt) {
      throw new NotFoundException('Product not found');
    }
    return product.data();
    ;
  }

  async updateProduct(productId: string, updateData: Partial<IProduct>): Promise<IProduct> {
    const product = await Product.findByIdAndUpdate(productId, updateData, { new: true });
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return product.data();
  }

  async deleteProduct(productId: string): Promise<boolean> {
    const product = await this.getProductById(productId);
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    product.deletedAt = new Date();
    await product.save();

    this.logger.info('Product deleted', { id: productId });
    return true;
  }

  async getProducts({limit = 20, page = 1, search = '', category = ''}) {
    this.logger.info('Fetching all products with limit', { limit });
    const filter: Record<string, any> = {deletedAt: null}; // Only fetch products that are not deleted

    if (search) {
      filter['$or'] = [
        {name: {$regex: search, $options: 'i'}},
        {description: {$regex: search, $options: 'i'}},
      ];
    }

    if (category) {
      filter['category'] = {$regex: category, $options: 'i'};
    }

    const skip = (page - 1) * limit;

    const products = await Product.find(filter)
      .limit(limit)
      .sort({ createdAt: -1 })
      .skip(skip)
      .exec();

    const count = await Product.countDocuments(filter);
    this.logger.info('Total products fetched', { count });
    const results = products.map(product => product.data());
    return {
      count,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
      itemsPerPage: limit,
      results,
    };
  }

  async getPopularProducts(limit: number = 10): Promise<IProduct[]> {
    this.logger.info('Fetching popular products', {limit});
    const products = await Product.find({deletedAt: null, isActive: true})
      .sort({averageRating: -1, createdAt: -1}) // Sort by average rating and then by creation date
      .limit(limit)
      .exec();
    return products.map(product => product.data())
  }

  async getNewProducts(limit: number = 10): Promise<IProduct[]> {
    this.logger.info('Fetching new products', {limit});
    const products = await Product.find({deletedAt: null, isActive: true})
      .sort({createdAt: -1}) // Sort by creation date
      .limit(limit)
      .exec();
    return products.map(product => product.data())
  }

  async getProductsCount(): Promise<number> {
    return Product.countDocuments({deletedAt: null});
  }
}

const productService = new ProductService();
export default productService;
