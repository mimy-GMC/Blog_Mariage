import mongoose from 'mongoose';

export const BlackListSchema = new mongoose.Schema({
    token: { type: String, required: true, index: true },
    type: { type: String, enum: ['access', 'refresh'], required: true },
    expiresAt: { type: Date, required: true }
});

// TTL : MongoDB supprime automatiquement le document quand expiresAt est passé
BlackListSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });