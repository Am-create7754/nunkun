import serverless from 'serverless-http';
import mongoose from 'mongoose';
import app from './app.js';

// Netlify function entry for the Express API (wired up in netlify/functions/api.js).
// Requests can arrive with the function's own path, so map it back to the /api routes.
const expressHandler = serverless(app, {
  request(req) {
    req.url = req.url.replace(/^\/\.netlify\/functions\/api/, '/api');
  },
});

// Reuse one MongoDB connection across warm invocations
let connection;

export const handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;
  if (!process.env.MONGO_URI) {
    return { statusCode: 500, body: JSON.stringify({ message: 'MONGO_URI is not set on Netlify' }) };
  }
  try {
    connection ??= mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 8000 });
    await connection;
  } catch (error) {
    connection = undefined;
    console.error('MongoDB connection error:', error.message);
    return { statusCode: 503, body: JSON.stringify({ message: 'Database unavailable' }) };
  }
  return expressHandler(event, context);
};
