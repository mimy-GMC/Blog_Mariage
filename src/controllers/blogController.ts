import { Request, Response } from 'express';
import * as BlogService from '../services/blogService';

export const createNews = async (req: Request, res: Response) => {
    try {
        const createdNew = await BlogService.createNews(req.body);
        res.status(201).json(createdNew);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}

export const getAllNews = async (req: Request, res: Response) => {
    const { page = 1, limit = 10, category, celebrantType, location } = req.query;

    const filters: any = {};
    if (category) filters.category = category;
    if (celebrantType) filters.celebrantType = celebrantType;
    if (location) filters.location = location;

    try {
        const allNews = await BlogService.getAllNews(
            parseInt(page.toString()),
            parseInt(limit.toString()),
            filters
        );
        res.status(200).json(allNews);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}

export const getNewsById = async (req: Request, res: Response) => {
    try {
        const newById = await BlogService.getNewsById(req.params.id);
        if (!newById) return res.status(404).json({ message: 'Article introuvable' });
        res.status(200).json(newById);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}

export const updateNews = async (req: Request, res: Response) => {
    try {
        const updatedNew = await BlogService.updateNews(req.params.id, req.body);
        if (!updatedNew) return res.status(404).json({ message: 'Article introuvable' });
        res.status(200).json(updatedNew);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}

export const deleteNews = async (req: Request, res: Response) => {
    try {
        const result = await BlogService.deleteNews(req.params.id);
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}

export const getSimilarNews = async (req: Request, res: Response) => {
    try {
        const recommendedNews = await BlogService.getSimilarNews(req.params.id);
        res.status(200).json(recommendedNews);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}