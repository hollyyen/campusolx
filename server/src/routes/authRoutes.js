import express from "express";
import passport from "passport";
import { googleCallback, getMe, logout, authFailure } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"], session: false })
);

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/api/auth/failure" }),
  googleCallback
);

router.get("/failure", authFailure);
router.get("/me", protect, getMe);
router.post("/logout", protect, logout);

export default router;
