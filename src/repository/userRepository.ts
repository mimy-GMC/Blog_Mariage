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