import express from 'express';
import {getAllUsers,registerNewAdmin} from '../controllers/userController.js';
import {isAuthenticated , isAuthorized} from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post("/add/new-admin" , isAuthenticated , isAuthorized("Admin") , registerNewAdmin)
router.get("/all" , isAuthenticated , isAuthorized("Admin") , getAllUsers)


export default router;