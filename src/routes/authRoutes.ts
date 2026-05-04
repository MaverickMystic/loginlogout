import { Router } from "express";
import jwt from 'jsonwebtoken'
import { login } from "../controller/loginController.ts";
import user from "../models/user.ts";
import authMiddleware from "../utils/authMiddleware.ts";
import type { AuthRequest } from "../utils/authMiddleware.ts";const router=Router();
router.route('/login').post(login);
router.get("/me", authMiddleware, (req: AuthRequest, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});
// Add this to authRoutes.ts
router.post('/refresh', async (req, res) => {
  const refreshToken = req.cookies?.refreshToken;

  if (!refreshToken) {
    return res.status(401).json({ message: "Refresh token missing" });
  }

  try {
    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET as string
    ) as { id: string };

    const foundUser = await user.findById(decoded.id);

    if (!foundUser) {
      return res.status(403).json({ message: "User not found" });
    }

    const newAccessToken = jwt.sign(
      {
        id: foundUser._id,
        username: foundUser.username,
      },
      process.env.JWT_SECRET as string,
      { expiresIn: "15m" }
    );

res.cookie("accessToken", newAccessToken, {
  httpOnly: true,
  secure: false,
  sameSite: "lax",
  maxAge: 15 * 60 * 1000,
});

return res.json({ success: true });
  } catch {
    return res.status(403).json({ message: "Invalid refresh token" });
  }
});
export default router;
