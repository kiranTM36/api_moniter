import express from 'express';
import { login, logOut, registerUser } from '../controllers/user.js';
import rateLimit  from '../middleware/rateLimit.js';

const router = express.Router();

router.post('/register', registerUser);

router.post('/login', rateLimit , login);

router.post('/logout', logOut);

export default router;
