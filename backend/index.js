import express from 'express';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from'dotenv';
import dns from "node:dns";
import taskRouter from './routes/taskRoute.js';

const app = express();
app.use(bodyParser.json());

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);
app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true
}));

dotenv.config();

dns.setServers(["8.8.8.8", "8.8.4.4"]);

mongoose
    .connect(process.env.MONGO_URL2)
    .then(() => {
        console.log("DB connected successfully.");
        app.listen(process.env.PORT, ()=>{
            console.log(`Server is running on http://localhost:${process.env.PORT}`);
        })
    })
    .catch((error) => console.log("Error for DB connection: ",error));


app.use("/api", taskRouter);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString()
  });
});