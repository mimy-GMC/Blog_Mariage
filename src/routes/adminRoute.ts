import { Router } from "express";
import * as AdminController from '../controllers/adminController';
import { AdminMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.post('/blogs', AdminMiddleware, AdminController.createBlogArti);
router.get('/blogs', AdminMiddleware, AdminController.getAllBlogArti);
router.put('/blogs/:id', AdminMiddleware, AdminController.updateBlogArti);
router.delete('/blogs/:id', AdminMiddleware, AdminController.deleteBlogArti);

export default router;