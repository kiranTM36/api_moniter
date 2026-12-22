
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
        password: process.env.PG_PASSWORD || 'kiran',
    },

    jwt : {
        secret : process.env.JWT_SECRET || 'replace_with_a_long_random_secret',
        expiresIn : '30d'
    },
    rateLimit : {
        windowMs : parseInt('900000', 10),
        maxRequests : parseInt('1000' , 10),
    }
}

export default config
