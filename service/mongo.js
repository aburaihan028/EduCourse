// lib/mongodb.js
import mongoose from "mongoose";

const MONGODB_URI = `${process.env.MONGODB_URI}/educonnect`;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env.local",
  );
}

/** * গ্লোবাল ভেরিয়েবল ব্যবহার করা হয় যাতে কানেকশন ক্যাশ (Cache) হয়ে থাকে।
 * ডেভেলপমেন্ট মোডে রিলোড দিলেও নতুন কানেকশন তৈরি হবে না।
 */
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

export async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
    console.log("Database connected:", mongoose.connection.host);
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}
