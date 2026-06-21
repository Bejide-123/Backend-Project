import dotenv from 'dotenv';
dotenv.config(); // Add this line FIRST!
import express from 'express';

import authRoutes from "./routes/auth.route.js"

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/auth', authRoutes);

export default app;