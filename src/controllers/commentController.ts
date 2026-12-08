import { Request, Response } from 'express';
import * as CommentService from '../services/commentService';

export const addComment = async (req: Request, res: Response) => {
    const userId = req.user?.userId;
    if (!userId) return res.status(401).json({ message: 'Utilisateur non authentifié' });

    const { blogId, comment } = req.body;
    if (!blogId || !comment) return res.status(400).json({ message: 'blogId et comment sont requis' });

    try {
        const newComment = await CommentService.addComment({ userId, blogId, comment });
        res.status(201).json(newComment);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}

export const getComment = async (req: Request, res: Response) => {
    try {
        const comments = await CommentService.getComment(req.params.id);
        res.status(200).json(comments);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}

export const updateComment = async (req: Request, res: Response) => {
    const { comment } = req.body;
    if (!comment) return res.status(400).json({ message: 'comment est requis' });

    try {
        const existing = await CommentService.getCommentById(req.params.id);
        if (!existing) return res.status(404).json({ message: 'Commentaire introuvable' });

        // Seul l'auteur (ou un admin) peut modifier
        if (existing.userId.toString() !== req.user?.userId && !req.isAdmin) {
            return res.status(403).json({ message: 'Action non autorisée' });
        }

        const updatedComment = await CommentService.updateComment(req.params.id, { comment });
        res.status(200).json(updatedComment);
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}

export const deleteComment = async (req: Request, res: Response) => {
    try {
        const existing = await CommentService.getCommentById(req.params.id);
        if (!existing) return res.status(404).json({ message: 'Commentaire introuvable' });

        // Seul l'auteur (ou un admin) peut supprimer
        if (existing.userId.toString() !== req.user?.userId && !req.isAdmin) {
            return res.status(403).json({ message: 'Action non autorisée' });
        }

        await CommentService.deleteComment(req.params.id);
        res.status(200).json({ message: 'Commentaire supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ message: error instanceof Error ? error.message : String(error) });
    }
}