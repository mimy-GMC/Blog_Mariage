import { Router } from "express";
import * as CommentController from '../controllers/commentController';
import { AuthMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.post('/', AuthMiddleware, CommentController.addComment);
router.get('/blog/:id', CommentController.getComment);
router.put('/blog/:id', AuthMiddleware, CommentController.updateComment);
router.delete('/blog/:id', AuthMiddleware, CommentController.deleteComment);

export default router;