// 🧠 Note the changed package source string on line 1
import { Sequelize } from 'sequelize-typescript'; 
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { User } from '../models/User.js';
import { Category } from '../models/Category.js';
import { Post } from '../models/Post.js';
import { Comment } from '../models/Comment.js';
import { Token } from '../models/Token.js';
import { Tag } from '../models/Tag.js';
import { PostTags } from '../models/PostTags.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// export const connection = new Sequelize({
//   database: process.env.DB_NAME,
//   username: process.env.DB_USER,
//   password: process.env.DB_PASSWORD,
//   host: process.env.DB_HOST,
//   dialect: 'mysql'as const,
//   port: process.env.DB_PORT || 3306,
//   logging: console.log,
//models: [path.join(__dirname, '../models/**/*.{js,ts}')], // Now this works perfectly!
//   models: [User, Category, Post, Comment, Token, Tag, PostTags], // Explicitly list models for better type safety
// });

// 1. Force the database port to explicitly evaluate DB_PORT (3306), NOT PORT (3000)
 
const isProduction = Boolean(process.env.DB_HOST);

export const connection = new Sequelize({
  database: process.env.DB_NAME || 'blog',
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  host: process.env.DB_HOST || '127.0.0.1',
  dialect: 'mysql',
  port: Number(process.env.DB_PORT) || 3306,
  logging: isProduction ? false : console.log,
  models: [User, Category, Post, Comment, Token, Tag, PostTags],
  ...(isProduction && {
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
  }),
});