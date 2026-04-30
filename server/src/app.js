import express from 'express';
import morgan from 'morgan';
import authRouter from './Routes/auth.routes.js';
import config from './config/config.js';
import cookieParser from 'cookie-parser';
import userRouter from './Routes/user.routes.js';
import cors from 'cors';

const app = express();


app.use(express.json());
app.use(cookieParser());
app.use(morgan('dev'));
app.use(cors({
    origin: { origin: config.CORS_ORIGIN },
    credentials: true
}));

app.get('/', (req, res) => {
    res.send('Welcome to the Auth API');
});

app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);




export default app;