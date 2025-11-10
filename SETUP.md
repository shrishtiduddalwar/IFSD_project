# Quick Setup Guide

## Prerequisites
- Node.js (v14 or higher)
- MongoDB installed and running locally, OR MongoDB Atlas account

## Step 1: Backend Setup

1. Navigate to backend folder:
```bash
cd inventory-management-app/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file in the backend folder:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/inventory_management
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
```

**Note**: If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string.

4. Start MongoDB (if running locally):
   - Windows: Open Command Prompt as Administrator and run `mongod`
   - macOS: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`

5. Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

Backend will run on http://localhost:5000

## Step 2: Frontend Setup

1. Open a new terminal and navigate to frontend folder:
```bash
cd inventory-management-app/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on http://localhost:3000

## Step 3: Access the Application

1. Open your browser and go to http://localhost:3000
2. Sign up for a new account (choose Admin or Staff role)
3. Start managing your inventory!

## Default Test Accounts

You can create accounts through the signup page:
- Admin account: Sign up with role "Admin"
- Staff account: Sign up with role "Staff"

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check if the MONGODB_URI in .env is correct
- For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use
- Backend: Change PORT in backend/.env
- Frontend: Vite will automatically use the next available port

### CORS Errors
- Make sure backend is running on port 5000
- Check that frontend proxy is configured correctly in vite.config.js

## Production Build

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

The production build will be in `frontend/dist` directory.

