import { AdminBlogModel } from "../databases/models/adminModel";

export const createBlog = async (blogCreate: any) => {
    try {
        return await AdminBlogModel.create(blogCreate);
    } catch (error) {
        throw error;
    }
}

export const getAllBlogArti = async () => {
    try {
        return await AdminBlogModel.find({});
    } catch (error) {
        throw error;
    }
}

export const updateBlogArti = async (idBlogArti: string, blogArti: any) => {
    try {
        return await AdminBlogModel.findByIdAndUpdate(idBlogArti, blogArti, { new: true });
    } catch (error) {
        throw error;
    }
}

export const deleteBlogArti = async (idBlogArti: string) => {
    try {
        return await AdminBlogModel.findByIdAndDelete(idBlogArti);
    } catch (error) {
        throw error;
    }
}