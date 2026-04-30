import dotenv from 'dotenv';

dotenv.config();


if(!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not defined in environment variables");
}

if(!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined in environment variables");
}

if(!process.env.NODE_ENV) {
    throw new Error("NODE_ENV is not defined in environment variables");
}

if(!process.env.SMTP_USER) {
    throw new Error("SMTP_USER is not defined in environment variables");
}

if(!process.env.SMTP_PASS) {
    throw new Error("SMTP_PASS is not defined in environment variables");
}

if(!process.env.SENDER_EMAIL) {
    throw new Error("SENDER_EMAIL is not defined in environment variables");
}

if(!process.env.CLIENT_URL) {
    throw new Error("CLIENT_URL is not defined in environment variables");
}

if(!process.env.CORS_ORIGIN) {
    console.warn("CORS_ORIGIN is not defined in environment variables, defaulting to http://localhost:5173");
}

const config = {
    MONGO_URI: process.env.MONGO_URI,    
    JWT_SECRET: process.env.JWT_SECRET,
    NODE_ENV: process.env.NODE_ENV,
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASS: process.env.SMTP_PASS,
    SENDER_EMAIL: process.env.SENDER_EMAIL,
    CLIENT_URL: process.env.CLIENT_URL,
    CORS_ORIGIN: process.env.CORS_ORIGIN
}


export default config;