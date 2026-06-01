import express from 'express';
import { forgotPassword, getUser, login, logout, register, resetPassword, updatePassword, verifyOtp } from '../controllers/authController.js';
import { isAuthenticated } from '../middlewares/authMiddleware.js';

const router = express.Router()

router.post("/register" , register)
router.post("/verify-otp" , verifyOtp)
router.post("/login" ,login)
router.get("/logout" , isAuthenticated, logout)
router.get("/me" , isAuthenticated, getUser)
router.post("/forgot/password" , forgotPassword)
router.put("/reset/password/:token" ,resetPassword)
router.put("/password/update" , isAuthenticated, updatePassword)


export default router;