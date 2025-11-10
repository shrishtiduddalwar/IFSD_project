# Inventory Management System

A complete Full Stack Inventory Management application built with React, Node.js, Express.js, and MongoDB.

## Features

- **User Authentication**: JWT-based login/signup with role-based access (Admin/Staff)
- **Inventory Management**: CRUD operations for inventory items
- **Dashboard**: Real-time statistics and low-stock alerts
- **Search & Filter**: Search by name, filter by category, and low-stock items
- **Stock Monitoring**: Automatic low-stock and out-of-stock alerts
- **Role-Based Access**: Admin can delete items, staff can view and edit

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (JSON Web Tokens)
- Bcryptjs
- CORS

## Project Structure

```
inventory-management-app/
│
├── backend/
│   ├── package.json
│   ├── server.js
│   ├── .env
│   ├── config/
│   │   └── db.js                # Database connection
│   ├── models/
│   │   ├── User.js              # User schema/model
│   │   └── Item.js              # Item schema/model
│   ├── routes/
│   │   ├── authRoutes.js        # Signup/Login routes
│   │   └── itemRoutes.js        # Inventory CRUD routes
│   ├── controllers/
│   │   ├── authController.js    # Logic for signup/login
│   │   └── itemController.js    # Logic for inventory management
│   ├── middleware/
│   │   └── authMiddleware.js    # Verify JWT token
│   └── utils/
│       └── generateToken.js     # JWT generation helper
│
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Signup.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Home.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── api.js           # Axios instance
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Manage auth state globally
│   │   └── index.css
│   └── index.html
│
├── README.md
└── .gitignore
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/inventory_management
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
```

4. Start MongoDB (if running locally):
```bash
# On Windows
mongod

# On macOS/Linux
sudo systemctl start mongod
```

5. Run the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

4. Run the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Items
- `GET /api/items` - Get all items (with query params: search, category, lowStock)
- `GET /api/items/:id` - Get single item
- `POST /api/items` - Create new item (protected)
- `PUT /api/items/:id` - Update item (protected)
- `DELETE /api/items/:id` - Delete item (protected, admin only)
- `GET /api/items/dashboard/stats` - Get dashboard statistics (protected)
- `GET /api/items/categories` - Get all categories (protected)

## Usage

1. **Sign Up**: Create a new account (Admin or Staff role)
2. **Login**: Sign in with your credentials
3. **Manage Inventory**: 
   - View all items
   - Add new items
   - Edit existing items
   - Delete items (Admin only)
   - Search and filter items
4. **Dashboard**: View statistics and low-stock alerts

## Features in Detail

### Authentication
- JWT-based authentication
- Role-based access control (Admin/Staff)
- Protected routes
- Automatic token refresh

### Inventory Management
- Add items with name, description, category, quantity, price
- Set low-stock thresholds
- Upload item images (URL)
- Real-time stock monitoring
- Visual alerts for low-stock and out-of-stock items

### Dashboard
- Total items count
- Total categories count
- Low-stock items count
- Out-of-stock items count
- Total inventory value
- Low-stock alerts table

### Search & Filter
- Search by item name, description, or category
- Filter by category
- Filter low-stock items
- Real-time search results

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - JWT token expiration time

### Frontend (.env)
- `VITE_API_URL` - Backend API URL (default: http://localhost:5000/api)

## Building for Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
```

The production build will be in the `frontend/dist` directory.

## License

This project is open source and available under the MIT License.

## Author

Created for Full Stack Development course project.

## Notes

- Make sure MongoDB is running before starting the backend server
- Change the JWT_SECRET in production
- Update MONGODB_URI if using MongoDB Atlas
- The frontend proxy is configured to forward `/api` requests to the backend

