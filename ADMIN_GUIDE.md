# Admin Setup and Login Guide

## Prerequisites

1. Make sure MongoDB is running on your system
2. Create a `.env` file in the `backend` directory with:
   ```
   MONGODB_URI=mongodb://localhost:27017/interior-woodworks
   JWT_SECRET=your-secret-key-change-in-production
   PORT=5000
   ```

## Step 1: Create Admin User

### Option 1: Using Default Credentials
Run this command in the backend directory:
```bash
cd backend
npm run create-admin
```

This will create an admin with:
- **Email**: `admin@example.com`
- **Password**: `admin123`

### Option 2: Using Custom Credentials
Run this command with your own email and password:
```bash
cd backend
npm run create-admin your-email@example.com your-password
```

Example:
```bash
npm run create-admin admin@interior.com MySecurePassword123
```

**Note**: The password will be automatically hashed using bcrypt.

## Step 2: Start the Backend Server

```bash
cd backend
npm run server
```

This will start the server with nodemon (auto-restart on file changes).

## Step 3: Start the Frontend Server

Open a new terminal and run:
```bash
cd frontend
npm run dev
```

## Step 4: Login to Admin Panel

1. Open your browser and go to: `http://localhost:3000/admin/login`

2. Enter your admin credentials:
   - **Email**: The email you used when creating the admin (e.g., `admin@example.com`)
   - **Password**: The password you set (e.g., `admin123`)

3. Click "Login"

4. You will be redirected to the Admin Dashboard at `/admin/dashboard`

## Admin Dashboard Features

Once logged in, you can:
- **Create Categories**: Click "+ Add" button to create new categories
- **Select Category**: Click on a category name to view/manage its images
- **Upload Images**: Select a category, then use the file input to upload images
- **Delete Images**: Hover over an image and click "Delete" button
- **Logout**: Click the "Logout" button in the top right

## Troubleshooting

### "Admin user already exists!"
- The email you're trying to use is already in the database
- Either use a different email or delete the existing user from MongoDB

### "Invalid credentials"
- Double-check your email and password
- Make sure you're using the exact email and password you created
- Passwords are case-sensitive

### "Cannot connect to MongoDB"
- Make sure MongoDB is running
- Check your `MONGODB_URI` in the `.env` file
- Verify MongoDB connection string is correct

### Token Expired
- Tokens expire after 7 days
- Simply login again to get a new token

## Security Notes

⚠️ **Important**: 
- Change the default password after first login
- Use a strong `JWT_SECRET` in production
- Never commit `.env` file to version control
- Use environment variables for sensitive data







