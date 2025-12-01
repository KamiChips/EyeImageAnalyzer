import type { Request, Response, NextFunction } from 'express';
import responseHandler from './responseHandler.js';
import jwt from 'jsonwebtoken';
import type { JwtPayload } from 'jsonwebtoken';

// Extend the Request object to include the userId for downstream use
interface AuthRequest extends Request {
    userId?: string;
    roles?: string[];
}

interface TokenPayload extends JwtPayload {
    userId: string;
    email: string;
    roles: string[];
}

const JWT_SECRET = process.env.JWT_SECRET;

export const protect = (req: AuthRequest, res: Response, next: NextFunction) => {
    // 1. Check for token in the 'Authorization' header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return responseHandler(res, 401, 'Access denied. No token provided.');
    }

    // Extract the token (removing 'Bearer ')
    const token = String(authHeader.split(' ')[1]);

    try {

        const secret = JWT_SECRET;

        if (!secret) {
            throw new Error('JWT_SECRET is not defined');
        }
        // Verify the token using the secret
        const decoded = jwt.verify(token, secret) as unknown as TokenPayload;
        
        // Attach user data to the request
        req.userId = decoded.userId; 
        req.roles = decoded.roles;

        next(); // Proceed to the next middleware or controller

    } catch (err) {
        // Token is invalid (expired, wrong signature, etc.)
        next(err);
    }
};

// Middleware that checks for the 'Admin' role
export const protectAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
    const userRoles = req.roles; 

    if (!userRoles){
        return responseHandler(res, 403, 'Forbidden: No roles found for user.');
    }
    const isAdmin = userRoles.includes('Admin') || userRoles.includes('Super Admin');

    if (!isAdmin) {
       return responseHandler(res, 403, 'Forbidden: Insufficient privileges.');
    }

    next();
};