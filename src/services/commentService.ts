import * as CommentRepository from '../repository/commentRepository';

export const addComment = async (myComment: any) => {
    try {
        return await CommentRepository.addComment(myComment);
    } catch (error) {
        throw new Error('Erreur lors de l\'ajout du commentaire.');
    }
}

export const getComment = async (blogId: string) => {
    try {
        return await CommentRepository.getComment(blogId);
    } catch (error) {
        throw new Error('Erreur lors de la récupération des commentaires.');
    }
}

export const updateComment = async (commentId: string, newComment: any) => {
    try {
        return await CommentRepository.updateComment(commentId, newComment);
    } catch (error) {
        throw new Error('Erreur lors de la mise à jour du commentaire.');
    }
}

export const deleteComment = async (id: string) => {
    try {
        return await CommentRepository.deleteComment(id);
    } catch (error) {
        throw new Error('Erreur lors de la suppression du commentaire.');
    }
}

export const getCommentById = async (commentId: string) => {
    try {
        return await CommentRepository.getCommentById(commentId);
    } catch (error) {
        throw new Error('Erreur lors de la récupération du commentaire.');
    }
}