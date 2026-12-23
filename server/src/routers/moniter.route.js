import express from 'express';
import { createMoniter, getAPIBId, getAPIByName, getMoniteredAPI, mergeTable, user } from '../controllers/moniter.js';
import { authorize } from '../middleware/auth.js';
import { ro } from 'zod/v4/locales';

const route = express.Router()

route.get('/moniter/user/:name' , authorize, mergeTable )

route.get('/moniter/:name' , getAPIByName )

route.get('/moniter/id/:id' , getAPIBId )

route.get('/moniter', authorize, getMoniteredAPI);

route.post('/moniter', authorize, createMoniter);

route.get('/user/all' , user)

export default route
