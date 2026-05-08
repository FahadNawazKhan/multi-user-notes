import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config()

const db = process.env.MONGO_URL

export const dbconnect = async () => {
    try {
        await mongoose.connect(db)
        console.log('database connected successfully');
    } catch (error) {
        console.log('database failed to connect:', error);
    }
}