
import amqp from 'amqplib';
import config from './index.js';
import logger from './logger.js';

class RabbitMQConnection {
    constructor() {
        this.connection = null;
        this.channel = null;
    }

    async connect() {
        try {
            this.connection = await amqp.connect(config.rabbitmq.url);

            this.channel = await this.connection.createChannel();

            await this.channel.assertQueue(
                config.rabbitmq.queue,
                { durable: true }
            );

            logger.info('RabbitMQ connected');

            return this.channel;

        } catch (error) {
            logger.error('RabbitMQ connection failed', { error });
            throw error;
        }
    }

    async publish(message) {
        if (!this.channel) {
            await this.connect();
        }

        this.channel.sendToQueue(
            config.rabbitmq.queue,
            Buffer.from(JSON.stringify(message)),
            { persistent: true }
        );

        logger.info('Message sent to RabbitMQ');
    }

    async disconnect() {
        if (this.channel) {
            await this.channel.close();
            this.channel = null;
        }

        if (this.connection) {
            await this.connection.close();
            this.connection = null;
        }

        logger.info('RabbitMQ disconnected');
    }
}

const rabbitmqConnection = new RabbitMQConnection();

export default rabbitmqConnection;
