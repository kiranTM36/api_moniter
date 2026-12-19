import express from 'express';
import { createMoniter } from '../controllers/moniter.js';
import { authorize } from '../middleware/auth.js';

const route = express.Router()

route.post('/moniter', authorize, createMoniter);

export default route
