import { Request, Response } from 'express';
import * as UserService from '../services/userService';

export const createUser = async (req: Request, res: Response) => {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ message: 'username, email et password sont requis' });
    }
    try {
        const newUser = await UserService.createUser({ username, email, password });
        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : 'Erreur lors de la création de l\'utilisateur' });
    }
}