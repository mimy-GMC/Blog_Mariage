import { Request, Response, NextFunction } from 'express';
import * as JwtUtils from '../utils/jwtUtil';
import { AuthPayload } from '../types/custom';

export const AuthMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authorization = req.headers.authorization;
        if (!authorization) {
            return res.status(401).json({ message: 'Token d\'authentification manquant' });
        }
        const token = authorization.replace('Bearer ', '');
        if (!token) {
            return res.status(401).json({ message: 'Token d\'authentification manquant' });
        }

        const decodedToken = JwtUtils.decodeAccessToken(token);
        if (!decodedToken || typeof decodedToken === 'string') {
            return res.status(401).json({ message: 'Token d\'authentification invalide' });
        }

        req.user = decodedToken as unknown as AuthPayload;
        req.isAdmin = (decodedToken as any).role === 'admin';
        next();
    } catch (error) {
        return res.status(500).json({ message: 'Erreur lors de la vérification du token' });
    }
}

export const AdminMiddleware = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const authorization = req.headers.authorization;
        if (!authorization) return res.status(401).json({ message: 'Token d\'authentification manquant' });

        const token = authorization.replace('Bearer ', '');
        const decodedToken = JwtUtils.decodeAccessToken(token);
        if (!decodedToken || typeof decodedToken === 'string') {
            return res.status(401).json({ message: 'Token d\'authentification invalide' });
        }

        if ((decodedToken as any).role !== 'admin') {
            return res.status(403).json({ message: 'Accès refusé. Seuls les administrateurs peuvent effectuer cette action.' });
        }

        req.user = decodedToken as unknown as AuthPayload;
        req.isAdmin = true;
        next();
    } catch (error) {
        return res.status(500).json({ message: 'Erreur lors de la vérification du token' });
    }
}