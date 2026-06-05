import mongoose from "mongoose";
import logger from "../logger";

let isDatabaseConnected = false;

const connectDatabase = async () => {
  const { MONGO_URI } = process.env;

  if (!MONGO_URI) {
    throw new Error('MONGO_URI is not defined in environment variables');
  }

  if (isDatabaseConnected) {
    logger.info('Database is already connected');
    return;
  }

  try {
    await mongoose.connect(MONGO_URI, {
      dbName: process.env.DB_NAME || 'ecommerce_app'
    });
    logger.info('Database connected successfully');
    isDatabaseConnected = true;
  } catch (error) {
    console.error('Database connection failed:', error);
    throw error;
  }
}

const disconnectDatabase = async () => {
  if (!isDatabaseConnected) {
    logger.info('Database is not connected');
    return;
  }

  try {
    await mongoose.disconnect();
    logger.info('Database disconnected successfully');
    isDatabaseConnected = false;
  } catch (error) {
    console.error('Failed to disconnect database:', error);
    throw error;
  }
};

export { connectDatabase, disconnectDatabase, isDatabaseConnected };