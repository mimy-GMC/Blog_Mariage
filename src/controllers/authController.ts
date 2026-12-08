import { Request, Response } from 'express';
import * as AuthService from '../services/authService';

export const login = async (req: Request, res: Response) => {
    const { email, password } = req.body;
    try {
        const tokens = await AuthService.login(email, password);
        res.status(200).json(tokens);
    } catch (error) {
        console.error("Erreur sur login:", error);
        res.status(401).json({ message: 'Email ou mot de passe incorrect' });
    }
}

export const logout = async (req: Request, res: Response) => {
    const token = (req.headers.authorization ?? '').replace('Bearer ', '');
    const refreshToken = req.body.refreshToken ||
        (typeof req.headers.refresh_token === 'string' ? req.headers.refresh_token.replace('Bearer ', '') : '');

    if (!token || !refreshToken) {
        return res.status(400).json({ message: 'Access token ou refresh token manquant' });
    }
    try {
        await AuthService.logout(token, refreshToken);
        res.status(200).json({ message: 'Déconnexion réussie' });
    } catch (error) {
        console.error("Error during logout:", error);
        res.status(500).json({ message: 'Erreur lors de la déconnexion' });
    }
}

export const refreshToken = async (req: Request, res: Response) => {
    const refreshToken = req.body.refreshToken ||
        (typeof req.headers['refresh-token'] === 'string' ? (req.headers['refresh-token'] as string).replace('Bearer ', '') : '');
    if (!refreshToken) return res.status(400).json({ message: 'Refresh token manquant' });

    try {
        const userToken = await AuthService.refreshToken(refreshToken);
        res.status(200).json(userToken);
    } catch (error) {
        res.status(401).json({ message: error instanceof Error ? error.message : String(error) });
    }
}