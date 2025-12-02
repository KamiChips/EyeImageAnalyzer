// Import necessary types from 'express' and 'jsonwebtoken' for strong typing.
import type { Request, Response, NextFunction } from 'express';
import responseHandler from './responseHandler.js';
import jwt from 'jsonwebtoken';
import type { JwtPayload } from 'jsonwebtoken';
import { getUserByIdService } from '../Models/User.js';

/**
 * @interface AuthRequest
 * @description Extends the standard Express Request object to include
 * authenticated user details (ID and roles) after token verification.
 */
interface AuthRequest extends Request {
    userId?: string;
    roles?: string[];
}

/**
 * @interface TokenPayload
 * @description Defines the expected structure of the decoded JWT payload.
 * This ensures the retrieved data is correctly typed.
 */
interface TokenPayload extends JwtPayload {
    userId: string;
    roles: string[]; // List of roles for Role-Based Access Control (RBAC).
}

// Retrieve the JWT secret key from environment variables for token verification.
const JWT_SECRET = process.env.JWT_SECRET;

/**
 * @function protect
 * @description Middleware to ensure the incoming request is authenticated using a JWT.
 * It verifies the token's signature and expiration, and attaches user data to the request.
 * @param {AuthRequest} req - The augmented Express request object.
 * @param {Response} res - The Express response object.
 * @param {NextFunction} next - The next middleware function.
 */
export const protect = (req: AuthRequest, res: Response, next: NextFunction) => {
    // Check for token in the 'Authorization' header (standard OAuth 2.0 practice)
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        // Halt the request chain if the header is missing or malformed.
        return responseHandler(res, 401, 'Access denied. No token provided.');
    }

    // Extract the token by splitting off the 'Bearer ' prefix.
    const token = String(authHeader.split(' ')[1]);

    try {
        const secret = JWT_SECRET;

        // Ensure the secret key is defined before attempting verification.
        if (!secret) {
            // Throw a specific error if the environment variable is misconfigured.
            throw new Error('JWT_SECRET is not defined');
        }
        
        // Verify the token using the secret. If valid, 'decoded' contains the payload.
        const decoded = jwt.verify(token, secret) as unknown as TokenPayload;
        
        // Attach crucial user data (ID and roles) from the token payload to the request object.
        // This makes user identity and permissions available to all downstream handlers.
        req.userId = decoded.userId; 
        req.roles = decoded.roles;

        next(); // Authorization successful, proceed to the next handler.

    } catch (err) {
        // Handle verification failure (e.g., token expired, invalid signature).
        // Pass the error to the Express error handler middleware.
        next(err);
    }
};

/**
 * @function protectAdmin
 * @description Middleware for Role-Based Access Control (RBAC).
 * It runs *after* the 'protect' middleware and checks if the authenticated user
 * possesses one of the administrator roles ('Admin' or 'Super Admin').
 * @param {AuthRequest} req - The augmented Express request object (must contain req.roles).
 * @param {Response} res - The Express response object.
 * @param {NextFunction} next - The next middleware function.
 */
export const protectAdmin = (req: AuthRequest, res: Response, next: NextFunction) => {
    // Retrieve roles attached by the previous 'protect' middleware.
    const userRoles = req.roles; 

    // Safety check: If roles were not attached (which shouldn't happen if 'protect' ran), deny access.
    if (!userRoles){
        return responseHandler(res, 403, 'Forbidden: No roles found for user.');
    }
    
    // Check if the user's roles array includes either of the required administrative roles.
    const isAdmin = userRoles.includes('Admin') || userRoles.includes('Super Admin');

    if (!isAdmin) {
        // Deny access with 403 Forbidden if the required role is missing.
        return responseHandler(res, 403, 'Forbidden: Insufficient privileges.');
    }

    // Authorization successful, the user is an admin.
    next();
};

/**
 * @function protectActive
 * @description Middleware to check if the user is active.
 * @param {AuthRequest} req - The augmented Express request object (must contain req.roles).
 * @param {Response} res - The Express response object.
 * @param {NextFunction} next - The next middleware function.
 */
export const protectActive = async (req: AuthRequest, res: any, next: any) => {

    // Assume that protect middleware has been run before this, and req.userId is present and valid

    // Get the user id from the request object (commonly set by previous authentication middleware)
    const userId = (req as any).userId;

    if (!userId) {
        return responseHandler(res, 401, 'Unauthorized: No user ID found');
    }

    // Retrieve the user using a service function (should be as fast as possible)
    const user = await getUserByIdService(userId);

    // Check if the user is found
    if (!user) {
        return responseHandler(res, 404, 'Forbidden: User not found');
    }

    // Check if user's active status is true
    if (!user.active) {
        return responseHandler(res, 403, 'Forbidden: User is not active');
    }

    // If everything is good, proceed to the next middleware
    next();
}