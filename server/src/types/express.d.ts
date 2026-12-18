import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface JwtPayload {
    id: string;
    email: string;
}

// Extend Express Request so req.user is typed in controllers
declare global {
    namespace Express {
        interface Request {
            user: JwtPayload;
        }
    }
}