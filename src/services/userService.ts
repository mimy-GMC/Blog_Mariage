import * as UserRepository from '../repository/userRepository';
import * as JwtUtil from '../utils/jwtUtil';

export const createUser = async (user: any) => {
    const existingMailUser = await UserRepository.findUserByEmail(user.email);
    const existingUser = await UserRepository.findOne(user.username);

    if (existingMailUser) throw new Error('Un utilisateur avec cet email existe déjà');
    if (existingUser) throw new Error('Ce nom d\'utilisateur est déjà pris');

    user.password = JwtUtil.hashPassword(user.password);
    try {
        return await UserRepository.createUser(user);
    } catch (error) {
        throw error;
    }
}

export const getUserByEmail = async (email: string) => {
    try {
        return await UserRepository.findUserByEmail(email);
    } catch (error) {
        throw error;
    }
}

export const getUserByName = async (username: string) => {
    try {
        return await UserRepository.findOne(username);
    } catch (error) {
        throw error;
    }
}