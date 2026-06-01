import { config } from 'dotenv'; 
config({ path: "./config/config.env" });  // move this to top

import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { ConnectDB } from './database/db.js';
import { errorMiddleware } from './middlewares/errorMiddleware.js';
import authRoutes from './routes/authRoutes.js';
import bookRoutes from './routes/bookRoutes.js';
import borrowRoutes from './routes/borrowRoutes.js';
import expressFileupload from 'express-fileupload';
import userRoutes from './routes/userRoutes.js';
import { notifyUsers } from './services/notifyUsers.js';

export const app = express();

app.use(cors({
    origin: [process.env.FRONTEND_URL],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(expressFileupload({
    useTempFiles: true,
    tempFileDir: "/tmp/"
}));

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/books", bookRoutes);
app.use("/api/v1/borrow", borrowRoutes);
app.use("/api/v1/user", userRoutes);

ConnectDB();
notifyUsers(); // Call the function to start the scheduled notifications

app.use(errorMiddleware);