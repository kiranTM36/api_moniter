
import dotenv from 'dotenv'

dotenv.config()

const config = {
    node_env: process.env.NODE_ENV || 'development',

    port: parseInt(process.env.PORT || '9000', 10),

    postgres: {
        host: process.env.PG_HOST || 'localhost',
        port: parseInt(process.env.PG_PORT || '5432', 10),
        database: process.env.PG_DATABASE || 'api_monitoring',
        user: process.env.PG_USER || 'postgres',
        password: process.env.PG_PASSWORD || 'change_me_for_local_development',
    },

    rabbitmq: {
        url: process.env.RABBITMQ_URL || 'amqp://admin:change_me_for_local_development@localhost:5672',
        queue: process.env.RABBITMQ_QUEUE || 'api_hits',
        publisherConfirms: true,
        retryAttempts: parseInt(process.env.RABBITMQ_RETRY_ATTEMPTS || '3', 10),
        retryDelayMs: parseInt(process.env.RABBITMQ_RETRY_DELAY_MS || '1000', 10),
    },

    jwt : {
        secret : process.env.JWT_SECRET || 'replace_with_a_long_random_secret',
        expiresIn : '24h'
    },
    rateLimit : {
        windowMs : parseInt('900000', 10),
        maxRequests : parseInt('1000' , 10),
    }
}

export default config
