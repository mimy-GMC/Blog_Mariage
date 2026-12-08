import { Request, Response } from 'express';
import * as AdminService from '../services/adminService';

export const createBlogArti = async (req: Request, res: Response) => {
    try {
        const blogCreate = { ...req.body, author: req.user?.userId };
        const newBlogArti = await AdminService.createBlog(blogCreate);
        res.status(201).json(newBlogArti);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}

export const getAllBlogArti = async (_req: Request, res: Response) => {
    try {
        const allBlogArti = await AdminService.getAllBlogArti();
        res.status(200).json(allBlogArti);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}

export const updateBlogArti = async (req: Request, res: Response) => {
    const idBlogArti = req.params.id;
    const blogArti = req.body;
    try {
        const updatedBlogArti = await AdminService.updateBlogArti(idBlogArti, blogArti);
        if (!updatedBlogArti) return res.status(404).json({ message: 'Article introuvable' });
        res.status(200).json(updatedBlogArti);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}

export const deleteBlogArti = async (req: Request, res: Response) => {
    const idBlogArti = req.params.id;
    try {
        const deleted = await AdminService.deleteBlogArti(idBlogArti);
        if (!deleted) return res.status(404).json({ message: 'Article introuvable' });
        res.status(200).json({ message: 'Article supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}