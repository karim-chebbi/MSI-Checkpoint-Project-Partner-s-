import 'dotenv/config'
import {AppServer} from './server';
import logger from "./logger";
import {connectDatabase, disconnectDatabase} from "./config/database";

/**
 * Main entry point for the application.
 * Initializes the database connection and starts the server.
 */

const startApp = async () => {
  try {
    await connectDatabase();
    const port = process.env.PORT || 4000;

    const server = new AppServer();
    await server.runSeeders(); // Run seeders before starting the server

    server.applyGlobalMiddlewares()
    server.applyRouteHandlers()
    server.applyErrorHandlers()

    server.run(port, () => {
      logger.info(`Server running on port ${port}`);
    })
  } catch (e) {
    await disconnectDatabase();
    logger.error('Error starting the application:', e);
    process.exit(1);
  }
}

startApp().finally();


