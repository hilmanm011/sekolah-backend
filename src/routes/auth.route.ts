import { Router } from "express";
import * as authController from "../controllers/auth.controller";

const router = Router();

router.post("/signup", authController.signUp);
// router.post("/verify-otp", authController.verifyOtpController);
// router.post("/resend-otp", authController.resendOtpController);
// router.post("/signin", authController.signInWithEmailOrPhone);
// router.post("/refresh", authController.refreshTokenController);
// router.post("/logout", authController.logoutController);
// router.post("/logout-all", authController.logoutAllDevicesController);
// router.post("/forget-password", authController.forgotPassword);
// router.post("/reset-password", authController.resetPassword);

export default router;
