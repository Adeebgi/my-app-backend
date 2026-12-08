import jwt, { type SignOptions } from 'jsonwebtoken';
import { User } from '../models/User.js';
import { type Request, type Response, type NextFunction } from 'express';

// Reads process.env at runtime (after dotenv has loaded) and narrows type to string
function getSecretKey(): string {
  const secretKey = process.env.JWT_SECRET;
  if (!secretKey) {
    throw new Error('JWT_SECRET is missing in environment variables');
  }
  return secretKey;
}

export const generateToken = (userId: number | string, expiresIn: SignOptions['expiresIn'] = '1h'): string => {
  return jwt.sign({ userId }, getSecretKey(), { expiresIn });
};

export function encryptPassword(password: string): string {
  const encryptedPassword = jwt.sign(password, getSecretKey());
  return encryptedPassword;
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, getSecretKey());
  } catch (err) {
    return null;
  }
}

export function authenticateJWT(req: Request, res: Response, next: NextFunction) {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ message: 'Access Denied. Token is not provided.' });
  }

  const verified = verifyToken(token);

  if (!verified) {
    return res.status(401).json({ message: 'Invalid Token.' });
  }

  User.findByPk((verified as any).userId).then((user) => {
    if (user) {
      (req as any).user = user;
      next();
    } else {
      return res.status(401).json({ message: 'User not found.' });
    }
  });
}
