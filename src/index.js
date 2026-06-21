import dotenv from 'dotenv';
dotenv.config({
      path: './.env'
});

console.log('DATABASE_URL loaded:', !!process.env.DATABASE_URL);
if (process.env.DATABASE_URL) {
  console.log('DATABASE_URL starts with:', process.env.DATABASE_URL.substring(0, 30));
} else {
  console.error('❌ DATABASE_URL is NOT loaded from .env file');
  console.log('Current working directory:', process.cwd());
  console.log('NODE_ENV:', process.env.NODE_ENV);
}

import express from 'express';
import { connectDB, disconnectDB }from './config/db.js';
import app from './app.js';


const startServer = async () => {
      try{
            await connectDB();
      } catch (error) {
            console.error('Failed to connect to the database:', error);
            process.exit(1);
      }
      const PORT = process.env.PORT || 5000;
      app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
      });
      
};

process.on("unhandledRejection", error => {
      console.error('Unhandled Rejection:', error);
      server.close(async () => {
            await disconnectDB();
            process.exit(1);
      });
})

process.on("uncaughtException", error => {
      console.error('Uncaught Exception:', error);
      server.close(async () => {            
            await disconnectDB();
            process.exit(1);
      });
})

process.on("SIGTERM", async () => {
      console.log('SIGTERM signal received: closing server');
      server.close(async () => {
            await disconnectDB();
            console.log('Server closed gracefully');
            process.exit(0);
      });
});

startServer();