import { config } from 'dotenv';
config();
import express from 'express';
import { connect } from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import todoRoutes from './routes/todo.js';
import authRoutes from './routes/auth.js';
import { apiLimiter, authLimiter } from './config/rateLimiter.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Security middleware - must be first
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' }, // Allow CORS for images/scripts
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'"],
      scriptSrc: ["'self'"],
      imgSrc: ["'self'", 'data:', 'https:'],
    },
  },
}));

// CORS configuration
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging middleware (only in development)
if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    const hasBody = req.body && Object.keys(req.body).length > 0;
    console.log(`${req.method} ${req.path}`, hasBody ? '- Body:' : '', hasBody ? req.body : '');
    next();
  });
}

// Health check route (before rate limiting)
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'API is healthy',
    timestamp: new Date().toISOString()
  });
});

// Rate limiting
app.use('/api/auth', authLimiter); // Stricter rate limit for auth routes
app.use('/api', apiLimiter); // General rate limit for all API routes

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);

// Default route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '✅ Todo API is running!',
    version: '2.0.0',
    endpoints: {
      auth: '/api/auth',
      todos: '/api/todos',
      health: '/health'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);

  // Don't leak error details in production
  const message = process.env.NODE_ENV === 'production'
    ? 'Internal server error'
    : err.message;

  res.status(err.status || 500).json({
    success: false,
    message: message
  });
});

// Connect to MongoDB and start server
const startServer = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }

    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is not defined in environment variables');
    }

    await connect(process.env.MONGO_URI);
    console.log('🟢 MongoDB connected successfully!');

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📡 API endpoints:`);
      console.log(`   - Auth: http://localhost:${PORT}/api/auth`);
      console.log(`   - Todos: http://localhost:${PORT}/api/todos`);
      console.log(`   - Health: http://localhost:${PORT}/health`);
      console.log(`\n🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (err) {
    console.error('🔴 Failed to start server:', err.message);
    process.exit(1);
  }
};

startServer();