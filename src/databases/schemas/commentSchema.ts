import mongoose from 'mongoose';

export const CommentSchema = new mongoose.Schema(
{
    userId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Users',
        required: true
    },
    blogId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Article', 
        required: true
    },
    comment: { 
        type: String, 
        required: true 
    }
},
{
    timestamps: true 
});