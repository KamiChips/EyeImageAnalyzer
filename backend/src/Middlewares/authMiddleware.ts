import type { Request, Response, NextFunction } from 'express';
import responseHandler from './responseHandler.js';
import jwt from 'jsonwebtoken';
import type { JwtPayload } from 'jsonwebtoken';

// Extend the Request object to include the userId for downstream use
interface AuthRequest extends Request {
    userId?: string;
}

interface TokenPayload extends JwtPayload {
    userId: string;
    email: string;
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
        // 2. Verify the token using the secret
        const decoded = jwt.verify(token, secret) as unknown as TokenPayload;
        
        // 3. Attach the userId to the request for use in controllers
        req.userId = decoded.userId; 

        next(); // Proceed to the next middleware or controller

    } catch (err) {
        // Token is invalid (expired, wrong signature, etc.)
        next(err);
    }
};