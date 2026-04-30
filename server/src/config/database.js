import mongoose from "mongoose";
import config from "./config.js";

const connectDB = () => {
    mongoose.connect(`${config.MONGO_URI}/mern-auth-assignment`)
    .then(() => {
        console.log("MongoDB connected successfully");
    })
    .catch((err) => {
        console.error("MongoDB connection error:", err);
    });
}

export default connectDB;