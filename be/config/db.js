import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config()

export async function connectDB() {
    const url = process.env.MONGODB_HOST + '/story';
    try {
        await mongoose.connect(url);
        console.log('Connected to Database')
    } catch (e) {
        console.log(e.message);
        process.exit();
    }
}