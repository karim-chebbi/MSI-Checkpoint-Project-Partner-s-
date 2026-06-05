import Express from 'express';
import {UserJWTPayload} from '../types';
import {UnauthorizedException} from './exceptions';
import {ZodError} from "zod";

export class UnifiedHandler {
  constructor(
    private req: Express.Request,
    private res: Express.Response
  ) {
  }

  public getAuthenticatedUser(): UserJWTPayload {
    // @ts-ignore
    const user = this.req.user as UserJWTPayload;
    if (!user) {
      throw new UnauthorizedException('User not authenticated');
    }
    return user;
  }

  public getQueryParams(): Record<string, string | string[]> {
    return this.req.query as Record<string, string | string[]>;
  }

  public getQueryParam(param: string, fallback = ''): string {
    return this.req.query[param] ? this.req.query[param].toString() : fallback;
  }

  public getBodyParams<T = Record<string, any>>(): T {
    return this.req.body as T;
  }

  public getBodyParam(param: string): any {
    return this.req.body[param];
  }

  public getHeader(header: string): string | undefined {
    return this.req.headers[header.toLowerCase()] as string | undefined;
  }

  public getPathParam(param: string): string {
    return this.req.params[param] || '';
  }

  public getMethod(): string {
    return this.req.method;
  }

  public getUrl(): string {
    return this.req.url;
  }

  public getIp(): string {
    return this.req.ip || this.req.connection.remoteAddress || '';
  }

  public getUserAgent(): string | undefined {
    return this.req.headers['user-agent'] as string | undefined;
  }

  public sendError(status: number, message: string, details: any = {}): void {
    this.res.status(status).json({ error: message, details });
  }

  public sendSuccess(data: any, message: string = 'process successful'): void {
    this.res.status(200).json({ message, data });
  }

  public sendNotFound(message: string = 'Not Found'): void {
    this.res.status(404).json({ error: message });
  }

  public sendBadRequest(message: string = 'Bad Request', details: any = {}): void {
    this.res.status(400).json({ error: message, details });
  }

  public sendValidationErrors(message: string = 'Validation Error', details: any): void {
    if (details instanceof ZodError) {
      const errors = JSON.parse(details.message);
      const validationErrors = errors.map((error: any) => error.message);
      this.res.status(400).json({error: message, validationErrors});
      return;
    }

    this.res.status(400).json({error: message, details});
  }

  public sendUnauthorized(message: string = 'Unauthorized'): void {
    this.res.status(401).json({ error: message });
  }
}

const unifyHandler = (req: Express.Request, res: Express.Response): UnifiedHandler => {
  return new UnifiedHandler(req, res);
}

export default unifyHandler;