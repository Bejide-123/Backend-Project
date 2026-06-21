import dotenv from 'dotenv';
dotenv.config(); // Add this line FIRST!

import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaNeon } from '@prisma/adapter-neon';

// Debug: Check if DATABASE_URL is loaded
console.log('DATABASE_URL loaded:', !!process.env.DATABASE_URL);

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  console.error('❌ DATABASE_URL environment variable is not set!');
  throw new Error('DATABASE_URL is required');
}

const pool = new Pool({ connectionString });
const adapter = new PrismaNeon(pool);

const prisma = new PrismaClient({
      adapter,
      log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error']
});

const connectDB = async () => {
      try {
            await prisma.$connect();
            console.log('Connected to the database successfully!');
      } catch (error) {
            console.error('Error connecting to the database:', error);
            process.exit(1);
      }
};

const disconnectDB = async () => {
      try {
            await prisma.$disconnect();
            console.log('Disconnected from the database successfully!');
      } catch (error) {
            console.error('Error disconnecting from the database:', error);
      }
};

export { prisma, connectDB, disconnectDB };