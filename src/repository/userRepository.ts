import { UserModel } from "../databases/models/userModel";

export const createUser = async (user: any) => {
    try {
        return await UserModel.create(user);
    } catch (error) {
        throw error;
    }
}

export const findUserByEmail = async (email: string) => {
    try {
        return await UserModel.findOne({ email });
    } catch (error) {
        throw error;
    }
}

export const findOne = async (username: string) => {
    try {
        return await UserModel.findOne({ username });
    } catch (error) {
        throw error;
    }
}

export const getAllUsers = async () => {
    try {
        // On exclut le mot de passe de la réponse avec select('-password')
        return await UserModel.find({}).select('-password');
    } catch (error) {
        throw error;
    }
}

export const getUserById = async (id: string) => {
    try {
        return await UserModel.findById(id).select('-password');
    } catch (error) {
        throw error;
    }
}

export const updateUser = async (id: string, user: any) => {
    try {
        return await UserModel.findByIdAndUpdate(id, user, { new: true }).select('-password');
    } catch (error) {
        throw error;
    }
}

export const deleteUser = async (id: string) => {
    try {
        return await UserModel.findByIdAndDelete(id);
    } catch (error) {
        throw error;
    }
}