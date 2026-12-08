import { Router } from "express";
import * as UserController from '../controllers/userController';
import { AdminMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.post('/', AdminMiddleware, UserController.createUser);
router.get('/', AdminMiddleware, UserController.getAllUsers);
router.put('/:id', AdminMiddleware, UserController.updateUser);
router.delete('/:id', AdminMiddleware, UserController.deleteUser);

export default router;