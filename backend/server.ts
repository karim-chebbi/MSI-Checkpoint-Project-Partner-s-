import 'dotenv/config'
import express, {NextFunction, Request, Response} from 'express';
import morgan from 'morgan';
import cors from 'cors';
import fs from "node:fs";
import path from "node:path";
import apiRouter from "./apiRouter";
import {ProductSeeder} from './modules/products/product.seeder';
import {AdminSeeder} from './modules/users/admin.seeder';
import logger from './logger';

const app = express();

const frontendDistPath = path.normalize(path.join(__dirname, '../frontend/dist'));
const frontendBuildExists = fs.existsSync(frontendDistPath);

export class AppServer {
  private productSeeder: ProductSeeder;
  private adminSeeder: AdminSeeder;

  constructor() {
    this.productSeeder = new ProductSeeder();
    this.adminSeeder = new AdminSeeder();
  }

  applyGlobalMiddlewares(): AppServer {
    app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded bodies
    app.use(express.json()); // Middleware to parse JSON bodies
    app.use(morgan('tiny')); // Middleware for logging HTTP requests
    app.use(express.static(frontendDistPath)); // Serve static files from the frontend build directory

    const corsOptions = {
      origin: '*', // Replace it with your frontend's origin
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
      credentials: true, // Enable cookies/authorization headers
      optionsSuccessStatus: 204, // Some legacy browsers choke on 204
    };

    app.use(cors(corsOptions));

    return this;
  }

  applyRouteHandlers(): AppServer {
    // Load API routes
    app.use('/api/v1', apiRouter); // loads the api routes

    // Serve the frontend application
    if (frontendBuildExists) {
      app.use(express.static(frontendDistPath)); // Serve static files from the React app's build directory
      app.get('/', (_, res) => { // Handle all other routes by serving the React app's index.html
        res.sendFile(path.join(frontendDistPath, 'index.html'));
      });
      app.get('/home', (_, res) => { // Handle all other routes by serving the React app's index.html
        res.sendFile(path.join(frontendDistPath, 'index.html'));
      });
    } else {
      app.get('/', (_, res) => { // If the frontend build does not exist, return a 404
        res.status(404).json({"message": "Not found"});
      });
    }

    return this;
  }

  applyErrorHandlers(): AppServer {
    // @ts-ignore
    app.use((err: any, req: Request, res: Response, _: NextFunction) => { // Error handling middleware
      logger.error('Error occurred:', err);
      res.status(err?.statusCode || 500).json({error: err?.message || 'Sorry an error occurred'});
    });

    app.use((_: Request, res: Response) => { // Catch-all route for 404 Not Found
      res.status(404).json({ error: 'Not Found' });
    });

    return this;
  }

  async runSeeders() {
    await this.productSeeder.seed();
    await this.adminSeeder.seed();
  }

  public run(port: number | string, callback?: () => void): void {
    try {
      app.listen(port, () => {
        if (callback) callback();
      });
    } catch (error) {
      logger.error('Failed to start server:', error);
      process.exit(1);
    }
  }
}
