import { NewBlogModel } from '../databases/models/blogModel';

export const createNews = async (newCreate: any) => {
    try {
        return await NewBlogModel.create(newCreate);
    } catch (error) {
        throw error;
    }
}

export const getAllNews = async (page: number, limit: number, filters: any) => {
    try {
        const skip = (page - 1) * limit;
        return await NewBlogModel.find(filters).skip(skip).limit(limit);
    } catch (error) {
        throw error;
    }
}

export const getNewsById = async (idArti: string) => {
    try {
        return await NewBlogModel.findById(idArti);
    } catch (error) {
        throw error;
    }
}

export const updateNews = async (artId: string, newBlog: any) => {
    try {
        return await NewBlogModel.findByIdAndUpdate(artId, newBlog, { new: true });
    } catch (error) {
        throw error;
    }
}

export const deleteNews = async (newId: string) => {
    try {
        return await NewBlogModel.findByIdAndDelete(newId);
    } catch (error) {
        throw error;
    }
}

export const getSimilarNews = async (idSinilar: string) => {
    try {
        const currentNews = await NewBlogModel.findById(idSinilar);
        if (!currentNews) throw new Error('Article introuvable');

        return await NewBlogModel
            .find({ category: currentNews.category, _id: { $ne: idSinilar } })
            .limit(5)
            .lean();
    } catch (error) {
        throw error;
    }
}