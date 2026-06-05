import {z} from 'zod';
import {createChildLogger} from '../../logger';
import productService from './product.service';
import {ProductCategoryNames} from './categories';
import {CreateProductSchema} from './dto.schemas';

export class ProductSeeder {
  async seed(): Promise<void> {
    const logger = createChildLogger('ProductSeeder');

    // Only seed in non-production environments
    if (process.env.NODE_ENV === 'production') {
      logger.info('Skipping product seeding in production environment');
      return;
    }

    const productCount = await productService.getProductsCount();

    if (productCount < 2) {
      const sampleProducts = [
        {
          name: 'Laptop Pro X',
          description: 'High-performance laptop with latest specifications',
          price: 1299.99,
          category: ProductCategoryNames.ELECTRONICS,
          stock: 50,
          images: ['https://example.com/images/laptop1.jpg', 'https://example.com/images/laptop2.jpg'],
          sku: 'LPRO-X-2025',
          brand: 'TechMaster',
          specifications: {
            processor: 'Intel i9 13th Gen',
            ram: '32GB DDR5',
            storage: '1TB SSD'
          },
          isActive: true
        },
        {
          name: 'Wireless Earbuds Pro',
          description: 'Premium wireless earbuds with active noise cancellation',
          price: 199.99,
          category: ProductCategoryNames.ELECTRONICS,
          stock: 100,
          images: ['https://example.com/images/earbuds1.jpg'],
          sku: 'WEB-PRO-2025',
          brand: 'AudioTech',
          specifications: {
            batteryLife: '24 hours',
            connectivity: 'Bluetooth 5.2'
          },
          isActive: true
        },
        {
          name: 'Smart Watch Elite',
          description: 'Feature-rich smartwatch with advanced health tracking',
          price: 299.99,
          category: ProductCategoryNames.ELECTRONICS,
          stock: 75,
          images: ['https://example.com/images/watch1.jpg', 'https://example.com/images/watch2.jpg'],
          sku: 'SWE-2025',
          brand: 'SmartLife',
          specifications: {
            display: 'AMOLED 1.4"',
            waterResistance: '5ATM'
          },
          isActive: true
        },
        {
          name: 'Pro Camera Kit X1000',
          description: 'Professional DSLR camera with multiple lenses',
          price: 899.99,
          category: ProductCategoryNames.PHOTOGRAPHY,
          stock: 25,
          images: ['https://example.com/images/camera1.jpg'],
          sku: 'PCK-X1000',
          brand: 'PhotoPro',
          specifications: {
            sensor: 'Full-frame CMOS',
            resolution: '45.7 MP'
          },
          isActive: true
        },
        {
          name: 'Gaming Console Plus',
          description: 'Next-gen gaming console with 4K HDR support',
          price: 499.99,
          category: ProductCategoryNames.GAMING,
          stock: 60,
          images: ['https://example.com/images/console1.jpg'],
          sku: 'GCP-2025',
          brand: 'GameTech',
          specifications: {
            resolution: '4K',
            storage: '1TB NVMe'
          },
          isActive: true
        },
        {
          name: 'Fitness Tracker Pro',
          description: 'Advanced fitness tracking device with heart rate monitoring',
          price: 79.99,
          category: ProductCategoryNames.FITNESS,
          stock: 150,
          images: ['https://example.com/images/tracker1.jpg'],
          sku: 'FTP-2025',
          brand: 'FitTech',
          specifications: {
            sensors: 'Heart rate, SpO2',
            batteryLife: '7 days'
          },
          isActive: true
        },
        {
          name: 'Smart Home Hub Elite',
          description: 'Central hub for complete smart home automation',
          price: 199.99,
          category: ProductCategoryNames.HOME_APPLIANCES,
          stock: 55,
          images: ['https://example.com/images/hub1.jpg'],
          sku: 'SHH-ELITE',
          brand: 'SmartHome',
          specifications: {
            compatibility: 'Alexa, Google Assistant',
            connectivity: 'Wi-Fi 6, Bluetooth 5.0'
          },
          isActive: true
        },
        {
          name: 'Pro Yoga Mat',
          description: 'Professional grade non-slip yoga mat',
          price: 49.99,
          category: ProductCategoryNames.SPORTS,
          stock: 120,
          images: ['https://example.com/images/yoga-mat1.jpg'],
          sku: 'PYM-2025',
          brand: 'YogaFit',
          specifications: {
            material: 'Eco-friendly TPE',
            thickness: '6mm'
          },
          isActive: true
        },
        {
          name: 'Gaming Mouse RGB',
          description: 'High-precision gaming mouse with customizable RGB',
          price: 79.99,
          category: ProductCategoryNames.GAMING,
          stock: 95,
          images: ['https://example.com/images/mouse1.jpg'],
          sku: 'GMR-2025',
          brand: 'GameGear',
          specifications: {
            dpi: '16000',
            buttons: '8 programmable'
          },
          isActive: true
        },
        {
          name: 'Premium Bluetooth Speaker',
          description: 'Portable speaker with superior sound quality',
          price: 129.99,
          category: ProductCategoryNames.ELECTRONICS,
          stock: 85,
          images: ['https://example.com/images/speaker1.jpg'],
          sku: 'PBS-2025',
          brand: 'SoundMaster',
          specifications: {
            power: '30W',
            waterproof: 'IPX7'
          },
          isActive: true
        }
      ];

      // Validate each product against the schema before creating
      for (const product of sampleProducts) {
        try {
          // Validate the product data
          CreateProductSchema.safeParse({...product, averageRating: 0});
          // Create the product if validation passes
          await productService.createProduct(product);
        } catch (error) {
          if (error instanceof z.ZodError) {
            logger.error(`Validation error for product ${product.name}:`, error.errors);
          } else {
            logger.error(`Error creating product ${product.name}:`, error);
          }
        }
      }

      console.log('Successfully seeded products');
    }
  }
}
