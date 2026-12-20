import express from 'express';
import { createMoniter, getAPIByName, getMoniteredAPI } from '../controllers/moniter.js';
import { authorize } from '../middleware/auth.js';

const route = express.Router()

route.get('/moniter/:name' , getAPIByName )

route.get('/moniter', authorize, getMoniteredAPI);

route.post('/moniter', authorize, createMoniter);

export default route
