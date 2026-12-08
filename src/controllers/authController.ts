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
    // Access token : toujours dans le header (vérifié par AuthMiddleware en amont)
    const token = (req.headers.authorization ?? '').replace('Bearer ', '');
    // Refresh token : uniquement dans le body (cohérent partout)
    const refreshToken = req.body.refreshToken;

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
    // Un seul endroit pour lire le refresh token : le body
    const refreshToken = req.body.refreshToken;
    if (!refreshToken) {
        return res.status(400).json({ message: 'Refresh token manquant' });
    }

    try {
        const userToken = await AuthService.refreshToken(refreshToken);
        res.status(200).json(userToken);
    } catch (error) {
        res.status(401).json({ message: error instanceof Error ? error.message : String(error) });
    }
}