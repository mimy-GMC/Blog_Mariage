import { Router } from "express";
import * as AuthController from '../controllers/authController';
import { AuthMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.post('/login', AuthController.login);
router.post('/logout', AuthMiddleware, AuthController.logout);
// Le refresh token se fait SANS AuthMiddleware (il utilise le refresh token du corps)
router.post('/refreshToken', AuthController.refreshToken);

export default router;