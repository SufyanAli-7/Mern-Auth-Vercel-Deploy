import express from 'express';
import morgan from 'morgan';
import authRouter from './Routes/auth.routes.js';
import config from './config/config.js';
import cookieParser from 'cookie-parser';
import userRouter from './Routes/user.routes.js';
import cors from 'cors';
import connectDB from './config/database.js';


const app = express();


app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));
app.use(cors({
    // origin: config.CORS_ORIGIN,
    origin: config.NODE_ENV === "production" ? true : (config.CORS_ORIGIN || "http://localhost:5173"),
    credentials: true
}));


app.use(async (req, res, next) => {
    await connectDB();
    next();
});


app.get('/', (req, res) => {
    res.send('Welcome to the Auth API');
});

app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);




export default app;