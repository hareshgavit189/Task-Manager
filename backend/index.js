import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dns from "node:dns";
import taskRouter from './routes/taskRoute.js';
import dotenv from'dotenv';
dotenv.config();

const app = express();
app.use(express.json());
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const allowedOrigins = [
    'http://localhost:5173',
    process.env.FRONTEND_URL,
];

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            console.error('Blocked by CORS:', origin);
            callback(new Error('Not allowed by CORS'));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));

app.use("/api", taskRouter);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString()
  });
});

mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
        console.log("DB connected successfully.");
        app.listen(process.env.PORT || 8000, ()=>{
            console.log(`Server is running`);
        })
    })
    .catch((error) => console.log("Error for DB connection: ",error));


