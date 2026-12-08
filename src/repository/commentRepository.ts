import { CommentModel } from "../databases/models/commentModel";

export const addComment = async (myComment: any) => {
    try {
        return await CommentModel.create(myComment);
    } catch (error) {
        throw error;
    }
}

export const getComment = async (blogId: string) => {
    try {
        return await CommentModel.find({ blogId });
    } catch (error) {
        throw error;
    }
}

export const updateComment = async (commentId: string, newComment: any) => {
    try {
        return await CommentModel.findByIdAndUpdate(commentId, newComment, { new: true });
    } catch (error) {
        throw error;
    }
}

export const deleteComment = async (id: string) => {
    try {
        return await CommentModel.findByIdAndDelete(id);
    } catch (error) {
        throw error;
    }
}

export const getCommentById = async (commentId: string) => {
    try {
        return await CommentModel.findById(commentId);
    } catch (error) {
        throw error;
    }
}