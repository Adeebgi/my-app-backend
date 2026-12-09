import dotenv from 'dotenv';
dotenv.config(
  { path: './.env' }
);
console.log('JWT_SECRET:', process.env.JWT_SECRET);
import express from 'express';
import authRoutes from './routes/auth.routes.js'
import { connection } from './Database/index.js';
import { User } from './models/User.js';
import { Category } from './models/Category.js';
import { Post } from './models/Post.js';
import { Comment } from './models/Comment.js';
import { Token } from './models/Token.js';
import { Tag } from './models/Tag.js';
import { PostTags } from './models/PostTags.js';
import categoryRoutes from './routes/category.routes.js';
import path from 'node:path';
import tagRoutes from './routes/tag.routes.js';
import cors from 'cors'
import postRoutes from './routes/post.routes.js'
import commentRoutes from './routes/comment.router.js'




const app = express();
const port = Number(process.env.PORT) || 5562;

//this line of two code used when you creating your api. it is body parser, it parses incoming requests with JSON payloads


// 1. Configure CORS BEFORE your routes
const allowedOrigins = [
  'http://localhost:5562',
  process.env.FRONTEND_URL
].filter((origin): origin is string => Boolean(origin));

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/categories', categoryRoutes);
app.use('/api/tags', tagRoutes);
app.use('/api/post', postRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/auth', authRoutes);

console.log("Registered routes verification:", categoryRoutes?.stack?.map((r: any) => r.route?.path));
app.use(express.json());
// creating our first endpoint

// to start a server

// Sync database first, then activate the server listener loop
async function startServer() {
  try {
    // Authenticate connection credentials
    await connection.authenticate();
    console.log('Connection to MySQL has been established successfully.');

    // Sync models with TablePlus database (creates tables if missing)
    await connection.sync(
    
    ); 
    console.log('Database schema synchronized successfully!');

    //Start the persistent network server loop
    const server =app.listen(port, () => {
        console.log(`Server is permanently listening on: http://localhost:${port}`);
        console.log("---Starting Server FILE ---- ");
    });

    server.on('error', (err) => {
      console.error('Server error:', err);
    });

  } catch (error) {
    console.error('Database connection or syncing failed:', error);
    // process.exit(1); // Force an error exit if the database configuration breaks
  }
}

startServer();


//applying change to the server automatically 
// need to install npm install install --save-dev typescript@6
// add to the script of index.ts ( "dev": "nodemon --watch src --ext ts --exec npx tsx src/index.ts")
//npm install --save-dev tsx
//npm run dev

// applying db. configuration using the the https://www.npmjs.com/package/sequelize-typescript


