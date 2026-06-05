import express from "express";

export type UserRole = 'user' | 'admin';

export type UserJWTPayload = {
  userId: string;
  email: string;
  role: UserRole;
}

// Extend Express Request type to include authenticated user
export interface AuthenticatedRequest extends express.Request {
  user: UserJWTPayload;
}

export type RouteMetadata = {
  path: string;
  description: string;
  method: 'get' | 'post' | 'put' | 'delete';
  handlers: express.RequestHandler[];
}