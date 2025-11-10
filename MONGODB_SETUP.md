# MongoDB Setup Guide

The signup is failing because MongoDB is not running. You have two options:

## Option 1: Install MongoDB Locally (Recommended for Development)

### Windows Installation:

1. **Download MongoDB:**
   - Go to https://www.mongodb.com/try/download/community
   - Download MongoDB Community Server for Windows
   - Run the installer and follow the setup wizard

2. **Start MongoDB:**
   - Open Command Prompt as Administrator
   - Navigate to MongoDB bin directory (usually `C:\Program Files\MongoDB\Server\7.0\bin`)
   - Run: `mongod`
   - Or install as a Windows Service (recommended):
     ```
     mongod --install --serviceName "MongoDB" --serviceDisplayName "MongoDB" --logpath "C:\data\log\mongod.log" --dbpath "C:\data\db"
     net start MongoDB
     ```

3. **Verify MongoDB is running:**
   - Open a new terminal
   - Run: `mongosh` (or `mongo` for older versions)
   - You should see the MongoDB shell

4. **The backend will automatically connect** once MongoDB is running

## Option 2: Use MongoDB Atlas (Cloud - Free)

This is easier and doesn't require local installation!

### Steps:

1. **Create a free MongoDB Atlas account:**
   - Go to https://www.mongodb.com/cloud/atlas/register
   - Sign up for a free account

2. **Create a cluster:**
   - Click "Build a Database"
   - Choose the FREE tier (M0)
   - Select a cloud provider and region
   - Click "Create"

3. **Create a database user:**
   - Go to "Database Access" in the left menu
   - Click "Add New Database User"
   - Choose "Password" authentication
   - Create a username and password (save these!)
   - Set user privileges to "Read and write to any database"
   - Click "Add User"

4. **Whitelist your IP:**
   - Go to "Network Access" in the left menu
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development) or add your specific IP
   - Click "Confirm"

5. **Get your connection string:**
   - Go to "Database" in the left menu
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/`)
   - Replace `<password>` with your database user password
   - Replace `<dbname>` with `inventory_management` (or any name you want)

6. **Update your .env file:**
   - Open `backend/.env`
   - Replace `MONGODB_URI` with your Atlas connection string:
     ```
     MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/inventory_management?retryWrites=true&w=majority
     ```

7. **Restart the backend server:**
   ```bash
   cd backend
   npm start
   ```

## Quick Test

After setting up MongoDB (either option), try signing up again:
1. Go to http://localhost:3000/signup
2. Fill in the form
3. Click "Sign up"

If it works, you'll be automatically logged in!

## Troubleshooting

### MongoDB not starting locally:
- Make sure you have the `data/db` directory (MongoDB needs this)
- Create it: `mkdir C:\data\db`
- Check if port 27017 is available

### Connection errors with Atlas:
- Make sure your IP is whitelisted
- Check that your password doesn't have special characters (or URL-encode them)
- Verify the connection string is correct

### Still having issues?
- Check the backend server console for error messages
- Make sure the backend server is running: `npm start` in the backend folder
- Verify MongoDB is running: `mongosh` (should connect successfully)

