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

export const getAllUsers = async (req: Request, res: Response) => {
    try {
        const users = await UserService.getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}

export const updateUser = async (req: Request, res: Response) => {
    try {
        const updatedUser = await UserService.updateUser(req.params.id, req.body);
        if (!updatedUser) return res.status(404).json({ message: 'Utilisateur introuvable' });
        res.status(200).json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}

export const deleteUser = async (req: Request, res: Response) => {
    try {
        await UserService.deleteUser(req.params.id);
        res.status(200).json({ message: 'Utilisateur supprimé avec succès' });
    } catch (error) {
        res.status(404).json({ message: error instanceof Error ? error.message : String(error) });
    }
}