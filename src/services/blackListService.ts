import * as JwtUtil from '../utils/jwtUtil';
import { BlackListModel } from '../databases/models/blackListModel';

export const addToBlacklist = async (accessToken: string, refreshToken: string) => {
    const entries: { token: string; type: 'access' | 'refresh'; expiresAt: Date }[] = [];

    if (accessToken) {
        entries.push({
            token: accessToken,
            type: 'access',
            expiresAt: JwtUtil.getTokenExpiry(accessToken)
        });
    }
    if (refreshToken) {
        entries.push({
            token: refreshToken,
            type: 'refresh',
            expiresAt: JwtUtil.getTokenExpiry(refreshToken)
        });
    }

    if (entries.length > 0) {
        await BlackListModel.insertMany(entries);
    }
    return 'Tokens ajoutés à la blacklist';
};

export const isBlacklisted = async (token: string, refreshToken: string) => {
    const count = await BlackListModel.countDocuments({
        token: { $in: [token, refreshToken].filter(Boolean) }
    });
    return count > 0;
};

export const isAccessTokenBlacklisted = async (accessToken: string) => {
    const found = await BlackListModel.findOne({ token: accessToken, type: 'access' });
    return !!found;
};

export const isRefreshTokenBlacklisted = async (refreshToken: string) => {
    const found = await BlackListModel.findOne({ token: refreshToken, type: 'refresh' });
    return !!found;
};

export const removeBlacklist = async (token: string) => {
    const result = await BlackListModel.deleteMany({ token });
    if (result.deletedCount === 0) {
        throw new Error('Token introuvable dans la blacklist');
    }
    return 'Token retiré de la blacklist';
};

export const getAllBlacklistedTokens = async () => {
    return await BlackListModel.find({});
};