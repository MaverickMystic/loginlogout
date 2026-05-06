import { Router } from "express";
import { login } from "../controller/loginController.ts";
import authMiddleware from "../utils/authMiddleware.ts";
import type { AuthRequest } from "../utils/authMiddleware.ts";import { refresh } from "../controller/refreshController.ts";
import { createPost } from "../controller/postController.ts";
const router=Router();
router.route('/login').post(login);
router.get("/me", authMiddleware, (req: AuthRequest, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});
// Add this to authRoutes.ts
router.post('/refresh',refresh);
router.post('/publishpost',createPost);
export default router;
