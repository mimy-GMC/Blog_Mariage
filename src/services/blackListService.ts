interface TokenData {
    token: string;
    refreshToken: string;
}

const blacklist: TokenData[] = [];

export const addToBlacklist = async (accessToken: string, refreshToken: string) => {
    blacklist.push({ token: accessToken, refreshToken });
    return 'Tokens ajoutés à la blacklist';
};

export const isBlacklisted = async (token: string, refreshToken: string) => {
    return blacklist.some(item => item.token === token && item.refreshToken === refreshToken);
}

export const isRefreshTokenBlacklisted = async (refreshToken: string) => {
    return blacklist.some(item => item.refreshToken === refreshToken);
}

export const removeBlacklist = async (token: string) => {
    const index = blacklist.findIndex(item => item.token === token);
    if (index !== -1) {
        blacklist.splice(index, 1);
        return 'Token retiré de la blacklist';
    }
    throw new Error('Token introuvable dans la blacklist');
}

export const getAllBlacklistedTokens = async () => blacklist;