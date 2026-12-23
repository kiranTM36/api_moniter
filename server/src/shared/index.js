import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config({ path: path.resolve(__dirname, '../../.env') })

const requiredEnv = (name) => {
    const value = process.env[name]
    if (!value) {
        throw new Error(`Missing required environment variable: ${name}`)
    }
    return value
}

const nodeEnv = process.env.NODE_ENV || 'development'
const isProduction = nodeEnv === 'production'
const databaseUrl = process.env.DATABASE_URL?.trim() || undefined

const resolvePostgresSsl = () => {
    if (process.env.PG_SSL === 'true') {
        return { rejectUnauthorized: false }
    }
    if (process.env.PG_SSL === 'false') {
        return false
    }
    if (databaseUrl && (databaseUrl.includes('rlwy.net') || databaseUrl.includes('sslmode=require'))) {
        return { rejectUnauthorized: false }
    }
    return undefined
}

const defaultClientUrls = ['https://api-moniter-phi.vercel.app', 'http://localhost:5173']

const parseClientUrls = (value) => {
    const urls = (value ? value.split(',') : defaultClientUrls)
        .map((url) => url.trim().replace(/\/+$/, ''))
        .filter(Boolean)

    return [...new Set(urls)]
}

const config = {
    node_env: nodeEnv,

    port: parseInt(process.env.PORT || '9000', 10),

    clientUrls: parseClientUrls(process.env.CLIENT_URL),

    postgres: {
        connectionString: databaseUrl,
        ssl: resolvePostgresSsl(),
        host: process.env.PG_HOST || 'localhost',
        port: parseInt(process.env.PG_PORT || '5432', 10),
        database: process.env.PG_DATABASE || 'api_monitoring',
        user: process.env.PG_USER || 'postgres',
        password: databaseUrl ? process.env.PG_PASSWORD : requiredEnv('PG_PASSWORD'),
    },

    jwt: {
        secret: requiredEnv('JWT_SECRET'),
        expiresIn: process.env.JWT_EXPIRES_IN || '30d',
    },

    cookie: {
        secure: process.env.COOKIE_SECURE ? process.env.COOKIE_SECURE === 'true' : isProduction,
        sameSite: process.env.COOKIE_SAMESITE || (isProduction ? 'none' : 'strict'),
    },

    rateLimit: {
        windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
        maxRequests: parseInt(process.env.RATE_LIMIT_MAX || '100', 10),
    },
}

export default config
