import mongoose from "mongoose";
import { MongoClient } from "mongodb";

export const connectMongoDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected To MongoDB");
    } catch (error) {
        console.log("Error Connecting To MongoDB: ", error);
    }
};

export async function connectDB() {
  if (mongoose.connection.readyState >= 1) return;
  return mongoose.connect(process.env.MONGODB_URI);
};

const uri = process.env.MONGODB_URI; // put your MongoDB connection string in .env.local
const options = {};


let client;
let clientPromise;


if (!process.env.MONGODB_URI) {
  throw new Error("Please add MONGODB_URI to your .env.local");
}


if (process.env.NODE_ENV === "development") {
  // reuse client in dev mode (hot reload fix)
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}


export default clientPromise;