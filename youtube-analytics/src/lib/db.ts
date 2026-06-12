import { Pool } from 'pg';
import { MongoClient } from 'mongodb';
import { createClient } from 'redis';

// PostgreSQL connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// MongoDB connection
let mongoClient: MongoClient | null = null;

async function getMongoClient() {
  if (!mongoClient) {
    mongoClient = new MongoClient(process.env.MONGODB_URI || '');
    await mongoClient.connect();
  }
  return mongoClient;
}

// Redis connection
let redisClient: ReturnType<typeof createClient> | null = null;

async function getRedisClient() {
  if (!redisClient) {
    redisClient = createClient({
      url: process.env.REDIS_URL,
    });
    await redisClient.connect();
  }
  return redisClient;
}

export { pool, getMongoClient, getRedisClient };
