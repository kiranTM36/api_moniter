import express from 'express';
import config from './shared/index.js';
import logger from './shared/logger.js';
import postgresConnection from './shared/postgresdb.js';
import cors from 'cors'
import cookieParse from 'cookie-parser'

import userRoute from './routers/user.route.js';
import moniterRoute from './routers/moniter.route.js';

const app = express();

app.use(cors({
    origin: (origin, callback) => {
        if (!origin) return callback(null, true)
        const normalizedOrigin = origin.replace(/\/+$/, '')
        if (config.clientUrls.includes(normalizedOrigin)) {
            return callback(null, true)
        }
        return callback(null, false)
    },
    credentials: true
}))

app.use(express.json())
app.use(cookieParse())

app.use('/api' , moniterRoute )
app.use('/api/user' , userRoute )

async function startServer() {
    try {
        // Connect PostgreSQL
        await postgresConnection.testConn();
        logger.info('PostgreSQL is ready');


        // Start Express server
        app.listen(config.port,"0.0.0.0", () => {
            logger.info(`Server is running on port ${config.port}`);
        });

    } catch (error) {
        logger.error('Could not start server', { error });
        process.exit(1);
    }
}

startServer();
