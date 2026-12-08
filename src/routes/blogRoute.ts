import { Router } from "express";
import * as BlogController from '../controllers/blogController';
import { AdminMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.post('/', AdminMiddleware, BlogController.createNews);
router.get('/', BlogController.getAllNews);
router.get('/:id', BlogController.getNewsById);
router.put('/:id', AdminMiddleware, BlogController.updateNews);
router.delete('/:id', AdminMiddleware, BlogController.deleteNews);
router.get('/:id/similar', BlogController.getSimilarNews);

export default router;