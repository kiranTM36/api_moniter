import express from 'express';
import { createMoniter } from '../controllers/moniter.js';

const route = express.Router()

route.post('/moniter' , createMoniter);

export default route
