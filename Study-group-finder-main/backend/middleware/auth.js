import admin from 'firebase-admin';
import User from '../models/User.js';

// Initialize Firebase Admin (only if credentials are provided)
let firebaseInitialized = false;
try {
  if (process.env.FIREBASE_PROJECT_ID) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL
      })
    });
    firebaseInitialized = true;
    console.log('✅ Firebase Admin initialized');
  }
} catch (error) {
  console.log('⚠️  Firebase Admin not initialized:', error.message);
}

export const authenticateToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split('Bearer ')[1];
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    if (firebaseInitialized) {
      // Verify Firebase token
      const decodedToken = await admin.auth().verifyIdToken(token);
      req.user = await User.findOne({ googleId: decodedToken.uid });
      
      if (!req.user) {
        return res.status(401).json({ error: 'User not found' });
      }
    } else {
      // For development without Firebase - simple user lookup
      const user = await User.findById(token);
      if (!user) {
        return res.status(401).json({ error: 'Invalid token' });
      }
      req.user = user;
    }

    next();
  } catch (error) {
    console.error('Auth error:', error);
    res.status(403).json({ error: 'Invalid or expired token' });
  }
};
