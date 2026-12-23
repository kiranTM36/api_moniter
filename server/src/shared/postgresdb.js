
import config from './index.js'
import pg from 'pg'
import logger from './logger.js'

const { Pool } = pg

class PostgresConnection {
    constructor() {
        this.pool = null
    }

    getPool() {
        if (!this.pool) {
            const poolConfig = config.postgres.connectionString
                ? {
                    connectionString: config.postgres.connectionString,
                    ...(config.postgres.ssl !== undefined && { ssl: config.postgres.ssl }),
                }
                : {
                    host: config.postgres.host,
                    port: config.postgres.port,
                    database: config.postgres.database,
                    user: config.postgres.user,
                    password: config.postgres.password,
                }

            this.pool = new Pool({
                ...poolConfig,
                max: 20,
                idleTimeoutMillis: 30000,
                connectionTimeoutMillis: 5000
            })

            this.pool.on('error', (error) => {
                logger.error('Unexpected error on idle PG Client:', error)
            })

            logger.info('PostgreSQL Pool Created')
        }

        return this.pool
    }

    async testConn() {
        try {
            const pool = this.getPool()

            const client = await pool.connect()

            logger.info('PostgreSQL Connected Successfully')

            client.release()

            return true

        } catch (error) {
            logger.error('PostgreSQL Connection Failed:', error)
            throw error
        }
    }

    async disconnect() {
        try {
            if (this.pool) {
                await this.pool.end()

                this.pool = null

                logger.info('PostgreSQL Disconnected')
            }
        } catch (error) {
            logger.error('Failed to disconnect PostgreSQL:', error)
            throw error
        }
    }
}

const postgresConnection = new PostgresConnection()

export default postgresConnection
