# Setup Guide - Sweet Shop Management System

This guide will help you set up and run the complete MERN stack application locally.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v5.0 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** (comes with Node.js)
- **Git** - [Download](https://git-scm.com/)

## Step-by-Step Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd SweetShop_Management
```

### 2. Backend Setup

#### 2.1 Install Dependencies

```bash
cd Backend
npm install
```

#### 2.2 Configure Environment Variables

Create a `.env` file in the `Backend` directory:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/sweetshop
JWT_SECRET=your-super-secret-jwt-key-change-in-production-min-32-chars
NODE_ENV=development
```

**Important**: 
- Change `JWT_SECRET` to a strong, random string in production
- If using MongoDB Atlas, replace `MONGODB_URI` with your connection string

#### 2.3 Start MongoDB

**Windows:**
```bash
# If MongoDB is installed as a service, it should start automatically
# Or run:
mongod
```

**macOS:**
```bash
brew services start mongodb-community
# Or:
mongod --config /usr/local/etc/mongod.conf
```

**Linux:**
```bash
sudo systemctl start mongod
# Or:
sudo service mongod start
```

**MongoDB Atlas (Cloud):**
- No local installation needed
- Use your Atlas connection string in `.env`

#### 2.4 Seed the Database (Optional)

This will create sample users and sweets:

```bash
npm run seed
```

This creates:
- **Admin User**: 
  - Email: `admin@sweetshop.com`
  - Password: `admin123`
- **Regular User**: 
  - Email: `user@sweetshop.com`
  - Password: `user123`
- **8 Sample Sweets**

#### 2.5 Start the Backend Server

```bash
npm run dev
```

The backend will start on `http://localhost:3000`

You should see:
```
MongoDB connected successfully
Server is running on port 3000
Environment: development
```

### 3. Frontend Setup

#### 3.1 Install Dependencies

Open a **new terminal window** and navigate to the frontend:

```bash
cd Frontend
npm install
```

#### 3.2 Configure Environment Variables (Optional)

Create a `.env` file in the `Frontend` directory:

```env
VITE_API_URL=http://localhost:3000/api
```

#### 3.3 Start the Frontend Server

```bash
npm run dev
```

The frontend will start on `http://localhost:5173`

### 4. Access the Application

1. Open your browser and navigate to: `http://localhost:5173`
2. You should see the login page
3. Use the seeded credentials to log in:
   - **Admin**: `admin@sweetshop.com` / `admin123`
   - **User**: `user@sweetshop.com` / `user123`

## Running Tests

### Backend Tests

```bash
cd Backend
npm test              # Watch mode (recommended for development)
npm run test:coverage # Generate coverage report
npm run test:ci       # Single run (for CI/CD)
```

### Expected Test Results

- ✅ All authentication tests pass
- ✅ All sweets management tests pass
- ✅ All inventory tests pass
- ✅ Coverage > 80%

## Troubleshooting

### MongoDB Connection Issues

**Error**: `MongoDB connection error`

**Solutions**:
1. Ensure MongoDB is running:
   ```bash
   # Check if MongoDB is running
   mongosh
   ```
2. Check your `MONGODB_URI` in `.env`
3. For MongoDB Atlas, ensure your IP is whitelisted

### Port Already in Use

**Error**: `Port 3000 is already in use`

**Solutions**:
1. Change the port in `Backend/.env`:
   ```env
   PORT=3001
   ```
2. Update frontend proxy in `Frontend/vite.config.ts`:
   ```typescript
   target: 'http://localhost:3001'
   ```

### CORS Errors

**Error**: `CORS policy: No 'Access-Control-Allow-Origin'`

**Solution**: Ensure the backend is running and CORS is enabled (already configured)

### Module Not Found Errors

**Error**: `Cannot find module`

**Solution**: 
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Development Workflow

### Recommended Workflow

1. **Start MongoDB** (if running locally)
2. **Start Backend**: `cd Backend && npm run dev`
3. **Start Frontend**: `cd Frontend && npm run dev` (in new terminal)
4. **Run Tests**: `cd Backend && npm test` (in another terminal)

### Hot Reload

- Backend: Automatically restarts on file changes (nodemon)
- Frontend: Automatically refreshes on file changes (Vite)

## Production Build

### Backend

```bash
cd Backend
npm run build
npm start
```

### Frontend

```bash
cd Frontend
npm run build
npm run preview
```

## Next Steps

1. ✅ Application is running
2. ✅ Test the API endpoints using Postman or the frontend
3. ✅ Review the test coverage
4. ✅ Explore the codebase structure
5. ✅ Try different user roles (admin vs user)

## Additional Resources

- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Documentation](https://expressjs.com/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review error messages in the console
3. Ensure all prerequisites are installed
4. Verify environment variables are set correctly

