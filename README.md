# Multi-User MERN Todo Application

A production-ready, multi-user Todo application built with the MERN stack (MongoDB, Express, React, Node.js) featuring JWT authentication, Redux Toolkit state management, and Axios for API calls.

## 🚀 Features

### Authentication
- ✅ User signup with email validation
- ✅ Secure login with JWT tokens
- ✅ Protected routes
- ✅ Password hashing with bcrypt
- ✅ Token-based authentication
- ✅ Persistent authentication state

### Multi-User Support
- ✅ Each user has their own isolated todos
- ✅ User-specific todo filtering
- ✅ Secure data isolation between users

### Frontend
- ✅ Modern React with functional components and hooks
- ✅ Redux Toolkit for state management
- ✅ React Router v6 for navigation
- ✅ Axios with interceptors for API calls
- ✅ Tailwind CSS for styling
- ✅ Responsive design
- ✅ Loading states and error handling

### Backend
- ✅ MVC architecture pattern
- ✅ JWT authentication
- ✅ Password hashing
- ✅ Input validation
- ✅ Error handling
- ✅ Rate limiting
- ✅ Security headers (Helmet)
- ✅ CORS configuration

## 📁 Project Structure

```
.
├── backend/
│   ├── config/
│   │   └── rateLimiter.js      # Rate limiting configuration
│   ├── controllers/
│   │   ├── authController.js   # Authentication logic
│   │   └── todoController.js   # Todo CRUD operations
│   ├── middleware/
│   │   └── auth.js             # JWT authentication middleware
│   ├── models/
│   │   ├── User.js             # User model
│   │   └── todo.js             # Todo model
│   ├── routes/
│   │   ├── auth.js             # Authentication routes
│   │   └── todo.js             # Todo routes
│   ├── utils/
│   │   ├── generateToken.js    # JWT token utilities
│   │   └── validation.js       # Input validation
│   ├── server.js               # Express server setup
│   └── package.json
│
└── todo-list/
    ├── src/
    │   ├── components/
    │   │   ├── ProtectedRoute.jsx  # Route protection
    │   │   ├── TodoForm.jsx        # Todo form component
    │   │   └── TodoItem.jsx        # Todo item component
    │   ├── pages/
    │   │   ├── Dashboard.jsx       # Main dashboard
    │   │   ├── Login.jsx           # Login page
    │   │   └── Signup.jsx          # Signup page
    │   ├── services/
    │   │   ├── api.js              # Todo API service
    │   │   └── authService.js      # Auth API service
    │   ├── store/
    │   │   ├── slices/
    │   │   │   ├── authSlice.js    # Auth Redux slice
    │   │   │   └── todoSlice.js    # Todo Redux slice
    │   │   └── store.js            # Redux store configuration
    │   ├── utils/
    │   │   └── axios.js            # Axios instance with interceptors
    │   ├── App.jsx                 # Main app component
    │   └── main.jsx                # Entry point
    └── package.json
```

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in `.env`:**
   ```env
   MONGO_URI=mongodb://localhost:27017/todo-app
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
   JWT_EXPIRE=7d
   CLIENT_URL=http://localhost:5173
   ```

5. **Start the backend server:**
   ```bash
   npm run dev
   ```
   Or for production:
   ```bash
   npm start
   ```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd todo-list
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file (optional if using default):**
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables in `.env`:**
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

5. **Start the development server:**
   ```bash
   npm run dev
   ```

The frontend will run on `http://localhost:5173`

## 📝 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)
- `POST /api/auth/logout` - Logout user (protected)

### Todos
- `GET /api/todos` - Get all todos for authenticated user (protected)
- `GET /api/todos/:id` - Get single todo (protected)
- `POST /api/todos` - Create new todo (protected)
- `PUT /api/todos/:id` - Update todo (protected)
- `PATCH /api/todos/:id/toggle` - Toggle todo completion (protected)
- `DELETE /api/todos/:id` - Delete todo (protected)

## 🔐 Security Features

- ✅ Password hashing with bcrypt (salt rounds: 12)
- ✅ JWT token authentication
- ✅ Protected API routes
- ✅ Rate limiting (auth: 5/15min, general: 100/15min)
- ✅ Security headers (Helmet)
- ✅ CORS configuration
- ✅ Input validation
- ✅ Error handling

## 🎨 UI Features

- ✅ Clean and modern design
- ✅ Responsive layout
- ✅ Loading indicators
- ✅ Error messages
- ✅ User-friendly interface
- ✅ Smooth transitions

## 📦 Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- Helmet
- express-rate-limit
- express-validator

### Frontend
- React 19
- Redux Toolkit
- React Router v6
- Axios
- Tailwind CSS
- Vite

## 🚀 Deployment

### Backend Deployment
1. Set `NODE_ENV=production`
2. Use a strong `JWT_SECRET`
3. Configure MongoDB Atlas connection string
4. Set `CLIENT_URL` to your frontend domain

### Frontend Deployment
1. Set `VITE_API_URL` to your backend API URL
2. Build the project: `npm run build`
3. Deploy the `dist` folder to your hosting service

## 📄 License

MIT License

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
