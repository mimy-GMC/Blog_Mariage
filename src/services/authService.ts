import * as JwtUtil from '../utils/jwtUtil';
import * as UserService from './userService';
import * as BlackListService from './blackListService';

export const login = async (email: string, password: string) => {
    const userLogin = await UserService.getUserByEmail(email);
    if (!userLogin) throw new Error('Utilisateur introuvable');

    const passwordCorrect = JwtUtil.comparePassword(password, userLogin.password);
    if (!passwordCorrect) throw new Error('Mot de passe incorrect');

    const payload = {
        userId: userLogin._id.toString(),
        email: userLogin.email,
        role: userLogin.role
    };

    const accessToken = JwtUtil.generateAccessToken(payload);
    const refreshToken = await JwtUtil.generateRefreshToken(payload);
    return { accessToken, refreshToken };
}

export const logout = async (token: string, refreshToken: string) => {
    return await BlackListService.addToBlacklist(token, refreshToken);
}

export const refreshToken = async (refreshToken: string) => {
    // 1. Refuse un refresh token déjà révoqué
    if (await BlackListService.isRefreshTokenBlacklisted(refreshToken)) {
        throw new Error('Refresh token révoqué');
    }

    // 2. Vérifie signature + expiration
    const rawPayload = await JwtUtil.verifyRefreshToken(refreshToken) as any;
    const { iat, exp, ...payload } = rawPayload;

    // 3. Génère les nouveaux tokens
    const accessToken = JwtUtil.generateAccessToken(payload);
    const newRefreshToken = await JwtUtil.generateRefreshToken(payload);

    // 4. Révoque l'ancien refresh token (rotation)
    await BlackListService.addToBlacklist('', refreshToken);

    return { accessToken, refreshToken: newRefreshToken };
}