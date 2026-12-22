import express from 'express';
import { login, logOut, registerUser , googleLogin } from '../controllers/user.js';
import rateLimit  from '../middleware/rateLimit.js';
import { authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', registerUser);

router.post('/login', rateLimit , login);

router.post('/login/google' , googleLogin)

router.get('/me', authorize, (req, res) => res.status(200).json({ success: true, user: { id: req.user.id, name: req.user.name, email: req.user.email, role: req.user.role } }));

router.post('/logout', logOut);

export default router;
