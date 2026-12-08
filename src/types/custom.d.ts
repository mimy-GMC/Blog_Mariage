import 'express';

export interface AuthPayload {
    userId: string;
    email: string;
    role: 'user' | 'admin';
}

declare global {
    namespace Express {
        interface Request {
            user?: AuthPayload;
            isAdmin?: boolean;
        }
    }
}