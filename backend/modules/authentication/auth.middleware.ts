import {NextFunction, Request, Response} from 'express';
import {createChildLogger} from '../../logger';

import {decodeJWT, isValidJWT} from "../../utils";
import {UnauthorizedException} from "../../utils/exceptions";
import {UserJWTPayload} from "../../types";

export const isUserAuthenticated: any = (req: Request, res: Response, next: NextFunction) => {
  const logger = createChildLogger('AuthMiddleware');

  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      logger.warn('No authentication token provided');
      throw new UnauthorizedException('No authentication token provided');
    }

    if (!isValidJWT(token)) {
      logger.warn('Invalid authentication token format');
      throw new UnauthorizedException('Invalid authentication token');
    }

    const user = decodeJWT(token) as UserJWTPayload
    if (!user) {
      logger.warn('Invalid authentication token');
      throw new Error('Unauthorized');
    }

    // @ts-expect-error attaches user to the request object
    req['user'] = user; // Attach user to request object
    next();
  } catch (error: Error | any) {
    logger.error('Authentication error', error);
    throw new UnauthorizedException(error?.message || 'Unauthorized');
  }
};

export const isAdminAuthenticated: any = (req: Request, res: Response, next: NextFunction) => {
  const logger = createChildLogger('AuthMiddleware');

  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      logger.warn('No authentication token provided');
      throw new UnauthorizedException('No authentication token provided');
    }

    if (!isValidJWT(token)) {
      logger.warn('Invalid authentication token format');
      throw new UnauthorizedException('Invalid authentication token');
    }

    const user = decodeJWT(token) as UserJWTPayload;
    if (!user || user.role !== 'admin') {
      logger.warn('Unauthorized access attempt by non-admin user');
      throw new UnauthorizedException('Unauthorized access');
    }

    // @ts-expect-error attaches user to the request object
    req['user'] = user; // Attach user to request object
    next();
  } catch (error: Error | any) {
    throw new UnauthorizedException(error?.message || 'Unauthorized');
  }
};