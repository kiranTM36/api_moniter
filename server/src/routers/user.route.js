import express from 'express';
import { login, registerUser } from '../controllers/user.js';
import rateLimit  from '../middleware/rateLimit.js';

const router = express.Router();

router.post('/register', registerUser);

router.post('/login', rateLimit , login);

export default router;
