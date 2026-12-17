import express from 'express';
import config from './shared/index.js';
import logger from './shared/logger.js';
import postgresConnection from './shared/postgresdb.js';
import rabbitmqConnection from './shared/rabbitmq.js';
import cors from 'cors'
import cookieParse from 'cookie-parser'

import userRoute from './routers/user.route.js';
import moniterRoute from './routers/moniter.route.js';

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))

app.use(express.json())
app.use(cookieParse())

app.get('/', (_req, res) => {
    res.send('API server is running');
});

app.get('/health' , (req , res) => {
    res.json({
        success : true,
        message : "server is healthy"
    })
})

app.use('/api' , moniterRoute )
app.use('/api/user' , userRoute )

async function startServer() {
    try {
        // Connect PostgreSQL
        await postgresConnection.testConn();
        logger.info('PostgreSQL is ready');

        // Connect RabbitMQ
        await rabbitmqConnection.connect();
        logger.info('RabbitMQ is ready');

        // Start Express server
        app.listen(config.port, () => {
            logger.info(`Server is running on port ${config.port}`);
        });

    } catch (error) {
        logger.error('Could not start server', { error });
        process.exit(1);
    }
}

startServer();
