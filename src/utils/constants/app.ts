import 'dotenv/config';

// Application
export const HOST_PORT = process.env.HOST_PORT || 3000;

// PostgreSQL
export const POSTGRES_URL =
  process.env.POSTGRES_URL ||
  'postgresql://nest_user:nest_password@psql-pix-gateway:5432/database';
export const DATABASE_SCHEMA = process.env.DATABASE_SCHEMA || 'public';

// Redis
export const REDIS_HOST = process.env.REDIS_HOST || 'redis-pix-gateway';
export const REDIS_PORT = process.env.REDIS_PORT
  ? parseInt(process.env.REDIS_PORT)
  : 6379;

// RabbitMQ
export const RABBITMQ_URL =
  process.env.RABBITMQ_URL || 'amqp://admin:admin@rabbitmq-pix-gateway:5672';

// MongoDB
export const MONGODB_URL =
  process.env.MONGODB_URL ||
  'mongodb://root:example@mongo-pix-gateway:27017/pix_gateway?authSource=admin';
