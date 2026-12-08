import { Request, Response, NextFunction } from 'express';
import * as JwtUtils from '../utils/jwtUtil';
import * as BlackListService from '../services/blackListService';
import { AuthPayload } from '../types/custom';

const extractToken = (req: Request): string | null => {
    const authorization = req.headers.authorization;
    if (!authorization) return null;
    const token = authorization.replace('Bearer ', '');
    return token || null;
};

const verifyToken = async (token: string) => {
    const decodedToken = JwtUtils.decodeAccessToken(token);
    if (!decodedToken || typeof decodedToken === 'string') {
        throw new Error('INVALID_TOKEN');
    }
    if (await BlackListService.isAccessTokenBlacklisted(token)) {
        throw new Error('TOKEN_REVOKED');
    }
    return decodedToken as unknown as AuthPayload;
};

export const AuthMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const token = extractToken(req);
    if (!token) {
        return res.status(401).json({ message: 'Token d\'authentification manquant' });
    }
    try {
        const decoded = await verifyToken(token);
        req.user = decoded;
        req.isAdmin = decoded.role === 'admin';
        next();
    } catch (error) {
        if (error instanceof Error && error.message === 'TOKEN_REVOKED') {
            return res.status(401).json({ message: 'Token révoqué' });
        }
        if (error instanceof Error && error.message === 'INVALID_TOKEN') {
            return res.status(401).json({ message: 'Token d\'authentification invalide' });
        }
        return res.status(500).json({ message: 'Erreur lors de la vérification du token' });
    }
};

export const AdminMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    const token = extractToken(req);
    if (!token) {
        return res.status(401).json({ message: 'Token d\'authentification manquant' });
    }
    try {
        const decoded = await verifyToken(token);
        if (decoded.role !== 'admin') {
            return res.status(403).json({ message: 'Accès refusé. Seuls les administrateurs peuvent effectuer cette action.' });
        }
        req.user = decoded;
        req.isAdmin = true;
        next();
    } catch (error) {
        if (error instanceof Error && error.message === 'TOKEN_REVOKED') {
            return res.status(401).json({ message: 'Token révoqué' });
        }
        if (error instanceof Error && error.message === 'INVALID_TOKEN') {
            return res.status(401).json({ message: 'Token d\'authentification invalide' });
        }
        return res.status(500).json({ message: 'Erreur lors de la vérification du token' });
    }
};