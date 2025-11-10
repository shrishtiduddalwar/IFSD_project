# MongoDB Local Installation Guide for Windows

## Step 1: Download MongoDB

1. **Visit the MongoDB download page:**
   - Go to: https://www.mongodb.com/try/download/community
   - Select:
     - **Version**: Latest (7.0 or newer)
     - **Platform**: Windows
     - **Package**: MSI
   - Click **Download**

2. **Alternative - Direct Download:**
   - Direct link: https://www.mongodb.com/try/download/community
   - Choose Windows x64 installer

## Step 2: Install MongoDB

1. **Run the installer:**
   - Double-click the downloaded `.msi` file
   - Click **Next** on the welcome screen

2. **Choose installation type:**
   - Select **Complete** (recommended)
   - Click **Next**

3. **Service Configuration:**
   - Check **Install MongoDB as a Service**
   - Service Name: **MongoDB** (default)
   - Service will run as: **Network Service user** (default)
   - Check **Run service as Network Service user**
   - Click **Next**

4. **Install MongoDB Compass (optional but recommended):**
   - MongoDB Compass is a GUI tool for MongoDB
   - Check **Install MongoDB Compass**
   - Click **Next**

5. **Install:**
   - Click **Install**
   - Wait for installation to complete
   - Click **Finish**

## Step 3: Verify Installation

1. **Check if MongoDB service is running:**
   - Press `Win + R`
   - Type `services.msc` and press Enter
   - Look for **MongoDB** service
   - It should be **Running**

2. **Test MongoDB in Command Prompt:**
   - Open Command Prompt or PowerShell
   - Run: `mongosh`
   - You should see the MongoDB shell prompt
   - Type `exit` to exit

## Step 4: Create Data Directory (if needed)

MongoDB needs a data directory. The installer usually creates this, but if you encounter issues:

1. **Create the data directory:**
   ```powershell
   mkdir C:\data\db
   ```

2. **Create the log directory:**
   ```powershell
   mkdir C:\data\log
   ```

## Step 5: Start MongoDB Service

If MongoDB service is not running:

1. **Using Services:**
   - Open Services (`services.msc`)
   - Find **MongoDB**
   - Right-click → **Start**

2. **Using Command Prompt (as Administrator):**
   ```powershell
   net start MongoDB
   ```

## Step 6: Verify MongoDB is Running

1. **Check if MongoDB is listening on port 27017:**
   ```powershell
   netstat -ano | findstr :27017
   ```

2. **Test connection:**
   ```powershell
   mongosh
   ```
   - You should see: `Current Mongosh Log ID: ...`
   - Type `exit` to leave

## Step 7: Update Your Backend Configuration

Your `.env` file should already have the correct MongoDB URI:
```
MONGODB_URI=mongodb://localhost:27017/inventory_management
```

This is the default local MongoDB connection string.

## Step 8: Restart Your Backend Server

1. **Stop the current backend server** (if running)
   - Press `Ctrl + C` in the terminal where it's running

2. **Start it again:**
   ```powershell
   cd backend
   npm start
   ```

3. **Check the console:**
   - You should see: `MongoDB Connected: 127.0.0.1`
   - If you see this, MongoDB is connected successfully!

## Troubleshooting

### MongoDB service won't start:

1. **Check if port 27017 is in use:**
   ```powershell
   netstat -ano | findstr :27017
   ```
   - If something else is using it, stop that service

2. **Check MongoDB logs:**
   - Location: `C:\Program Files\MongoDB\Server\7.0\log\mongod.log`
   - Look for error messages

3. **Reinstall MongoDB:**
   - Uninstall from Control Panel
   - Delete `C:\data\db` and `C:\data\log` directories
   - Reinstall following the steps above

### MongoDB command not found:

1. **Add MongoDB to PATH:**
   - MongoDB is usually installed in: `C:\Program Files\MongoDB\Server\7.0\bin`
   - Add this to your system PATH:
     - Right-click **This PC** → **Properties**
     - Click **Advanced system settings**
     - Click **Environment Variables**
     - Under **System variables**, find **Path**
     - Click **Edit**
     - Click **New**
     - Add: `C:\Program Files\MongoDB\Server\7.0\bin`
     - Click **OK** on all windows
     - Restart your terminal

### Permission errors:

1. **Run as Administrator:**
   - Right-click Command Prompt/PowerShell
   - Select **Run as administrator**

2. **Check folder permissions:**
   - Make sure `C:\data\db` has write permissions
   - Right-click folder → **Properties** → **Security**
   - Ensure your user has **Full control**

## Quick Test

After installation, test if everything works:

1. **Start MongoDB service:**
   ```powershell
   net start MongoDB
   ```

2. **Test connection:**
   ```powershell
   mongosh
   ```

3. **In MongoDB shell, test a command:**
   ```javascript
   use inventory_management
   db.test.insertOne({name: "test"})
   db.test.find()
   exit
   ```

4. **Start your backend:**
   ```powershell
   cd backend
   npm start
   ```

5. **Check console for:**
   - `MongoDB Connected: 127.0.0.1`

If you see this, you're all set! 🎉

## Next Steps

Once MongoDB is running:
1. Go to http://localhost:3000/signup
2. Create your account
3. Start managing your inventory!

## Need Help?

If you encounter any issues:
1. Check the MongoDB logs: `C:\Program Files\MongoDB\Server\7.0\log\mongod.log`
2. Verify the service is running: `services.msc`
3. Test the connection: `mongosh`
4. Check the backend console for error messages

