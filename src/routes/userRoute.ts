import { Router } from "express";
import * as UserController from '../controllers/userController';
import { AdminMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.post('/', AdminMiddleware, UserController.createUser);

export default router;