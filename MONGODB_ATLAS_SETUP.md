# MongoDB Atlas Connection Setup

## ✅ Connection Configured

Your backend is now configured to connect to MongoDB Atlas using:
```
mongodb+srv://shrishtiduddalwar:****@cluster0.jfmkmzp.mongodb.net/inventory_management
```

## Important: MongoDB Atlas Configuration

For the connection to work, you need to complete these steps in MongoDB Atlas:

### 1. Whitelist Your IP Address

1. Log in to MongoDB Atlas: https://cloud.mongodb.com
2. Go to your cluster → **Network Access** (left sidebar)
3. Click **Add IP Address**
4. For development, click **Allow Access from Anywhere** (0.0.0.0/0)
   - ⚠️ Note: For production, use specific IP addresses for security
5. Click **Confirm**

### 2. Verify Database User

1. Go to **Database Access** (left sidebar)
2. Make sure your user (`shrishtiduddalwar`) exists
3. Verify the user has **Read and write to any database** permissions
4. If the password is incorrect, update it and update the connection string in `.env`

### 3. Test the Connection

1. Make sure your backend server is running:
   ```bash
   cd backend
   npm start
   ```

2. Check the console for:
   - ✅ `MongoDB Connected: cluster0-shard-00-00.jfmkmzp.mongodb.net`
   - ❌ If you see an error, check the error message below

## Common Issues

### Authentication Failed
- **Cause**: Wrong password or username
- **Solution**: 
  1. Go to MongoDB Atlas → Database Access
  2. Verify or reset the password
  3. Update the `.env` file with the correct password

### IP Not Whitelisted
- **Cause**: Your IP address is not in the allowed list
- **Solution**:
  1. Go to MongoDB Atlas → Network Access
  2. Add your current IP address
  3. Or allow access from anywhere (0.0.0.0/0) for development

### Connection Timeout
- **Cause**: Firewall or network issues
- **Solution**:
  1. Check your internet connection
  2. Verify MongoDB Atlas cluster is running
  3. Check if your firewall is blocking the connection

### Database Not Found
- **Cause**: The database name in the connection string doesn't exist
- **Solution**: 
  - MongoDB Atlas will create the database automatically when you first write to it
  - The database name `inventory_management` will be created on first use

## Testing the Connection

### Method 1: Test Signup
1. Go to http://localhost:3000/signup
2. Fill in the form and click "Sign up"
3. If successful, MongoDB is connected! ✅
4. If it fails, check the error message and backend console

### Method 2: Check Backend Console
When you start the backend server, you should see:
```
MongoDB Connected: cluster0-shard-00-00.jfmkmzp.mongodb.net
Server is running on port 5000
```

If you see an error instead, check the error message and refer to the "Common Issues" section above.

## Current Configuration

- **Backend**: Running on http://localhost:5000
- **Frontend**: Running on http://localhost:3000
- **Database**: MongoDB Atlas (Cloud)
- **Connection String**: Stored in `backend/.env`

## Next Steps

1. ✅ Whitelist your IP in MongoDB Atlas
2. ✅ Verify database user permissions
3. ✅ Test signup at http://localhost:3000/signup
4. ✅ Start managing your inventory!

## Security Note

⚠️ **Important**: The connection string contains your password. Make sure:
- The `.env` file is in `.gitignore` (it should be)
- Never commit the `.env` file to version control
- For production, use environment variables or a secrets manager
- Consider using a stronger password for production

## Need Help?

If you're still having issues:
1. Check the backend server console for detailed error messages
2. Verify all MongoDB Atlas settings (Network Access, Database Access)
3. Test the connection string in MongoDB Compass (GUI tool)
4. Check MongoDB Atlas cluster status in the dashboard

