import * as UserRepository from '../repository/userRepository';
import * as JwtUtil from '../utils/jwtUtil';

export const createUser = async (user: any) => {
    const existingMailUser = await UserRepository.findUserByEmail(user.email);
    const existingUser = await UserRepository.findOne(user.username);

    if (existingMailUser) throw new Error('Un utilisateur avec cet email existe déjà');
    if (existingUser) throw new Error('Ce nom d\'utilisateur est déjà pris');

    user.role = 'user';   // force le rôle - impossible de créer un admin via cette route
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

export const getAllUsers = async () => {
    try {
        return await UserRepository.getAllUsers();
    } catch (error) {
        throw error;
    }
}

export const getUserById = async (id: string) => {
    try {
        return await UserRepository.getUserById(id);
    } catch (error) {
        throw error;
    }
}

export const updateUser = async (id: string, userData: any) => {
    try {
        // Si l'admin essaie de modifier le mot de passe, on doit le hasher
        if (userData.password) {
            userData.password = JwtUtil.hashPassword(userData.password);
        }
        return await UserRepository.updateUser(id, userData);
    } catch (error) {
        throw error;
    }
}

export const deleteUser = async (id: string) => {
    try {
        const deleted = await UserRepository.deleteUser(id);
        if (!deleted) throw new Error('Utilisateur introuvable');
        return deleted;
    } catch (error) {
        throw error;
    }
}