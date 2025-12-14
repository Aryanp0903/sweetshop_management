# Sweet Shop Management System - Backend API

A RESTful API built with Node.js, Express, TypeScript, and MongoDB for managing a sweet shop inventory.

## Features

- **User Authentication**: Register and login with JWT token-based authentication
- **Sweet Management**: CRUD operations for sweets (Create, Read, Update, Delete)
- **Search Functionality**: Search sweets by name, category, or price range
- **Inventory Management**: Purchase and restock operations with role-based access control
- **Admin Authorization**: Admin-only endpoints for deleting sweets and restocking
- **Test-Driven Development**: Comprehensive test coverage with Jest

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Testing**: Jest with Supertest
- **Validation**: Express Validator

## Project Structure

```
Backend/
├── src/
│   ├── config/
│   │   └── database.ts          # MongoDB connection
│   ├── models/
│   │   ├── User.ts              # User model
│   │   └── Sweet.ts             # Sweet model
│   ├── middleware/
│   │   └── auth.ts              # Authentication & authorization middleware
│   ├── routes/
│   │   ├── auth.ts              # Authentication routes
│   │   ├── sweets.ts            # Sweet management routes
│   │   └── inventory.ts        # Inventory management routes
│   ├── utils/
│   │   └── jwt.ts               # JWT token generation
│   ├── scripts/
│   │   └── seed.ts              # Database seeding script
│   ├── __tests__/
│   │   ├── auth.test.ts         # Authentication tests
│   │   ├── sweets.test.ts       # Sweet management tests
│   │   └── inventory.test.ts    # Inventory tests
│   └── server.ts                # Express server setup
├── package.json
├── tsconfig.json
├── jest.config.js
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Create a `.env` file in the Backend directory:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/sweetshop
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   NODE_ENV=development
   ```

3. **Start MongoDB**:
   Make sure MongoDB is running on your system or update `MONGODB_URI` to point to your MongoDB instance.

4. **Seed the database** (optional):
   ```bash
   npm run seed
   ```
   This will create:
   - Admin user: `admin@sweetshop.com` / `admin123`
   - Regular user: `user@sweetshop.com` / `user123`
   - Sample sweets data

5. **Run the server**:
   ```bash
   npm run dev
   ```

   The server will start on `http://localhost:3000`

## API Endpoints

### Authentication

- **POST /api/auth/register** - Register a new user
  ```json
  {
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }
  ```

- **POST /api/auth/login** - Login user
  ```json
  {
    "email": "test@example.com",
    "password": "password123"
  }
  ```

### Sweets (Protected - Requires JWT Token)

- **POST /api/sweets** - Add a new sweet
  ```json
  {
    "name": "Gulab Jamun",
    "category": "Indian",
    "price": 50,
    "quantity": 100
  }
  ```

- **GET /api/sweets** - Get all sweets

- **GET /api/sweets/search?name=Gulab&category=Indian&minPrice=30&maxPrice=60** - Search sweets

- **PUT /api/sweets/:id** - Update a sweet
  ```json
  {
    "name": "Premium Gulab Jamun",
    "price": 60
  }
  ```

- **DELETE /api/sweets/:id** - Delete a sweet (Admin only)

### Inventory (Protected - Requires JWT Token)

- **POST /api/sweets/:id/purchase** - Purchase a sweet (decrease quantity)
  ```json
  {
    "quantity": 5
  }
  ```

- **POST /api/sweets/:id/restock** - Restock a sweet (Admin only)
  ```json
  {
    "quantity": 50
  }
  ```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## User Roles

- **user**: Regular user with access to view, create, update sweets, and purchase
- **admin**: Admin user with additional permissions to delete sweets and restock inventory

## Testing

Run tests using Jest:
```bash
npm test
```

Run tests with coverage:
```bash
npm run test:coverage
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run seed` - Seed database with sample data

## Database Models

### User
- `username` (String, unique, required)
- `email` (String, unique, required)
- `password` (String, hashed, required)
- `role` (String, enum: ['user', 'admin'], default: 'user')

### Sweet
- `name` (String, required)
- `category` (String, required)
- `price` (Number, required, min: 0)
- `quantity` (Number, required, min: 0, default: 0)

## Development Notes

- The project follows Test-Driven Development (TDD) principles
- All endpoints are tested with comprehensive test suites
- Password hashing is done using bcryptjs
- JWT tokens expire after 7 days
- Input validation is performed using express-validator

