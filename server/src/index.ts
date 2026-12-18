import express, { type Request, type Response } from 'express';
import cors from 'cors';
import "dotenv"
import cookieParser from 'cookie-parser';
import { connectDB } from './db/connect-db';
import { userRoute } from './routes/user.routes';
import { taskRoute } from './routes/task.routes';

const app = express()
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
}))

app.use(express.json())
app.use(cookieParser())

app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use("/auth", userRoute)
app.use("/auth", taskRoute)
const port = process.env.PORT ? process.env.PORT : 5004
const startServer = async () => {
    await connectDB();
    app.listen(port, () => {
        console.log(`🚀 Server running on http://localhost:${port}`);
    });
};
startServer()