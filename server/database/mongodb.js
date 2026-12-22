import mongoose from 'mongoose';
import { DB_URI, NODE_ENV } from "../config/env.js";

if (!DB_URI) {
    throw new Error('Failed to connect to mongodb because DB_URI is missing');
}

const connectToDatabase = async (retries = 5, delayMs = 5000) => {
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            await mongoose.connect(DB_URI, {
                serverSelectionTimeoutMS: 10000,
            });

            console.log(`MongoDB Connected successfully in ${NODE_ENV}`);
            return;
        } catch (error) {
            console.error(`Unable to connect to MongoDB (attempt ${attempt}/${retries}): ${error.message}`);

            if (attempt === retries) {
                process.exit(1);
            }

            await new Promise((res) => setTimeout(res, delayMs));
        }
    }
};

export default connectToDatabase;
