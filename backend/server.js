import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import itemRoutes from './routes/itemRoutes.js';

dotenv.config();

// Connect to MongoDB (non-blocking)
connectDB().then((connected) => {
  if (!connected) {
    console.warn('⚠️  Server is running but MongoDB is not connected. Database operations will fail.');
    console.warn('💡 To fix this:');
    console.warn('   1. Start MongoDB locally: mongod');
    console.warn('   2. Or use MongoDB Atlas and update MONGODB_URI in .env file');
  }
});

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001', 'http://localhost:3002', 'http://localhost:3003'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running' });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

