// import mongoose from "mongoose";
// import config from "./config.js";

// const connectDB = () => {
//     mongoose.connect(`${config.MONGO_URI}/mern-auth-assignment`)
//     .then(() => {
//         console.log("MongoDB connected successfully");
//     })
//     .catch((err) => {
//         console.error("MongoDB connection error:", err);
//     });
// }

// export default connectDB;


import mongoose from "mongoose";
import config from "./config.js";

// Connection cache takay bar bar Vercel naya connection na banaye
let isConnected = false;

const connectDB = async () => {
    if (isConnected) {
        console.log("Using existing database connection");
        return;
    }

    try {
        const db = await mongoose.connect(`${config.MONGO_URI}/mern-auth-assignment`);
        isConnected = db.connections[0].readyState === 1;
        console.log("MongoDB connected successfully");
    } catch (err) {
        console.error("MongoDB connection error:", err);
    }
}

export default connectDB;