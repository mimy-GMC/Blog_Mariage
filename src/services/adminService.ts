import * as AdminRepository from '../repository/adminRepository';

export const createBlog = async (blogCreate: any) => {
    try {
        return await AdminRepository.createBlog(blogCreate);
    } catch (error) {
        throw new Error('Erreur lors de la création de l\'article de blog');
    }
}

export const getAllBlogArti = async () => {
    try {
        return await AdminRepository.getAllBlogArti();
    } catch (error) {
        throw new Error('Erreur lors de la récupération des articles de blog');
    }
}

export const updateBlogArti = async (idBlogArti: string, blogArti: any) => {
    try {
        return await AdminRepository.updateBlogArti(idBlogArti, blogArti);
    } catch (error) {
        throw new Error('Erreur lors de la mise à jour de l\'article de blog');
    }
}

export const deleteBlogArti = async (idBlogArti: string) => {
    try {
        return await AdminRepository.deleteBlogArti(idBlogArti);
    } catch (error) {
        throw new Error('Erreur lors de la suppression de l\'article de blog');
    }
}