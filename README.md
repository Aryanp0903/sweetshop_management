# Sweet Shop Management System

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing a sweet shop inventory. Built with TypeScript and following Test-Driven Development (TDD) principles.

**Repository:** [https://github.com/Aryanp0903/sweetshop_management](https://github.com/Aryanp0903/sweetshop_management)

## 🎯 Features

### Backend API
- ✅ User authentication (Register & Login) with JWT tokens
- ✅ Sweet management (CRUD operations)
- ✅ Search functionality (by name, category, price range)
- ✅ Inventory management (Purchase & Restock)
- ✅ Role-based access control (User & Admin)
- ✅ Comprehensive test coverage with TDD approach

### Frontend
- ✅ Modern React UI with TypeScript
- ✅ **Separate Admin and User Panels** with distinct designs
- ✅ User authentication pages (Login & Register)
- ✅ **Admin Dashboard** with statistics and analytics
- ✅ **User Dashboard** with shopping interface
- ✅ Sweets listing and search functionality
- ✅ Add, edit, delete sweets (admin)
- ✅ Purchase and restock operations
- ✅ Role-based routing and access control
- ✅ Responsive design for all devices

## 🛠️ Technology Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Testing**: Jest with Supertest
- **Validation**: Express Validator

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **State Management**: React Query

## 📁 Project Structure

```
SweetShop_Management/
├── Backend/
│   ├── src/
│   │   ├── config/          # Database configuration
│   │   ├── models/          # MongoDB models (User, Sweet)
│   │   ├── middleware/      # Auth middleware
│   │   ├── routes/          # API routes
│   │   ├── utils/           # Utility functions
│   │   ├── scripts/         # Seed script
│   │   ├── __tests__/       # Test files (TDD)
│   │   └── server.ts        # Express server
│   ├── package.json
│   └── README.md
├── Frontend/
│   ├── src/
│   │   ├── admin/          # Admin panel components
│   │   │   ├── layouts/     # AdminLayout component
│   │   │   └── pages/       # Admin pages (Dashboard, Inventory, Analytics)
│   │   ├── user/           # User panel components
│   │   │   ├── layouts/     # UserLayout component
│   │   │   └── pages/       # User pages (Dashboard, Sweets, Orders)
│   │   ├── components/      # Shared components (AdminRoute)
│   │   ├── contexts/        # React contexts (AuthContext)
│   │   ├── pages/           # Shared pages (Login, Register, AddSweet, EditSweet)
│   │   ├── services/        # API service layer
│   │   └── App.tsx          # Main app component with routing
│   ├── package.json
│   └── README.md
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd Backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Create `.env` file**:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/sweetshop
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   NODE_ENV=development
   ```

4. **Start MongoDB** (if running locally):
   ```bash
   # On Windows
   mongod

   # On macOS/Linux
   sudo systemctl start mongod
   ```

5. **Seed the database** (optional):
   ```bash
   npm run seed
   ```

6. **Run the backend server**:
   ```bash
   npm run dev
   ```

   Backend will run on `http://localhost:3000`

### Frontend Setup

1. **Navigate to frontend directory** (in a new terminal):
   ```bash
   cd Frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the frontend**:
   ```bash
   npm run dev
   ```

   Frontend will run on `http://localhost:5173`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Sweets (Protected)
- `POST /api/sweets` - Add a new sweet
- `GET /api/sweets` - Get all sweets
- `GET /api/sweets/search` - Search sweets (query params: name, category, minPrice, maxPrice)
- `PUT /api/sweets/:id` - Update a sweet
- `DELETE /api/sweets/:id` - Delete a sweet (Admin only)

### Inventory (Protected)
- `POST /api/sweets/:id/purchase` - Purchase a sweet (decrease quantity)
- `POST /api/sweets/:id/restock` - Restock a sweet (Admin only)

## 🧪 Testing

### Backend Tests

Run tests from the Backend directory:
```bash
cd Backend
npm test
```

Run tests with coverage:
```bash
npm run test:coverage
```

## 👤 User Roles

- **user**: Can view, create, update sweets, and purchase
- **admin**: All user permissions plus:
  - Delete sweets
  - Restock inventory

## 🔐 Accessing the Admin Panel

### Step 1: Start the Servers

**Backend Server:**
```bash
cd Backend
npm run dev
```
Backend runs on `http://localhost:3000`

**Frontend Server:**
```bash
cd Frontend
npm run dev
```
Frontend runs on `http://localhost:5173`

### Step 2: Create Admin User

**Option A: Use Seed Script (Recommended)**
```bash
cd Backend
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

**Option B: Register and Manually Set Admin Role**
1. Register a new user through the frontend
2. Update the user's role to `admin` in MongoDB

### Step 3: Login as Admin

1. Open browser: `http://localhost:5173`
2. Click "Login"
3. Enter admin credentials:
   - Email: `admin@sweetshop.com`
   - Password: `admin123`
4. You'll be automatically redirected to `/admin/dashboard`

### Admin Panel Features

Once logged in as admin, you'll have access to:

- **Admin Dashboard** (`/admin/dashboard`)
  - Statistics overview (total sweets, quantity, stock alerts)
  - Quick actions for common tasks
  - Inventory value calculations

- **Manage Inventory** (`/admin/sweets`)
  - View all sweets with detailed information
  - Search and filter functionality
  - Edit, Restock, and Delete operations
  - Stock status indicators

- **Add New Sweet** (`/admin/sweets/add`)
  - Form to add new items to inventory
  - Validation for all fields

- **Edit Sweet** (`/admin/sweets/edit/:id`)
  - Update existing sweet details
  - Modify name, category, price, and quantity

- **Analytics** (`/admin/analytics`)
  - Category breakdown
  - Price range analysis
  - Stock status reports
  - Inventory value calculations

### Admin Panel Design

- **Purple gradient sidebar** navigation
- **Professional layout** optimized for management tasks
- **Responsive design** for all screen sizes
- **Role-based routing** - automatically redirects based on user role

### User Panel (Separate Interface)

Regular users are redirected to `/user/dashboard` with:
- **Pink gradient header** navigation
- **Shopping-focused interface**
- **Browse and purchase** functionality
- **Search and filter** options

## 📝 Database Models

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

## 🔐 Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

Tokens are automatically stored and included in requests by the frontend.

## 🎓 TDD Approach

This project follows Test-Driven Development principles:
1. Tests are written first (see `Backend/src/__tests__/`)
2. Implementation follows to make tests pass
3. Comprehensive test coverage for all endpoints

## 🚧 Development Scripts

### Backend
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage
- `npm run seed` - Seed database with sample data

### Frontend
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📄 License

ISC

## 👨‍💻 Development Notes

- The project uses TypeScript for type safety
- Password hashing is done using bcryptjs
- JWT tokens expire after 7 days
- Input validation is performed using express-validator
- MongoDB indexes are set up for efficient searching
- CORS is enabled for frontend-backend communication

## 📸 Screenshots

### Login Page
![Login Page](screenshots/login.png)
*User authentication interface*

### Dashboard
![Dashboard](screenshots/dashboard.png)
*Main dashboard with navigation options*

### Sweets List
![Sweets List](screenshots/sweets-list.png)
*Grid view of all available sweets with search functionality*

### Add Sweet Form
![Add Sweet](screenshots/add-sweet.png)
*Form to add new sweets to inventory*

### Admin Features
![Admin Features](screenshots/admin-features.png)
*Admin-only features: Edit, Restock, and Delete*

*Note: Screenshots should be added to a `screenshots/` directory in the project root*

## 🧪 Test Report

### Backend Test Coverage

Run the test suite to generate a coverage report:

```bash
cd Backend
npm run test:coverage
```

**Test Results Summary:**
- ✅ Authentication Tests: 8 test cases
  - User registration (success, duplicate email, duplicate username, validation errors)
  - User login (success, invalid credentials, missing fields)
  
- ✅ Sweets Management Tests: 12 test cases
  - Create sweet (success, authentication required, validation)
  - Get all sweets (success, authentication required)
  - Search sweets (by name, category, price range)
  - Update sweet (success, authentication required, not found)
  - Delete sweet (admin only, user forbidden, authentication required)

- ✅ Inventory Tests: 10 test cases
  - Purchase sweet (success, insufficient stock, validation, not found)
  - Restock sweet (admin success, user forbidden, validation, not found)

**Total Test Cases: 30+**
**Coverage Target: >80%**

### Running Tests

```bash
# Backend tests
cd Backend
npm test              # Watch mode
npm run test:coverage # With coverage report
npm run test:ci       # CI mode (single run)

# Frontend (if tests are added)
cd Frontend
npm test
```

## 🤖 My AI Usage

### AI Tools Used

I used **Cursor AI** (powered by Claude) extensively throughout the development of this project. Cursor AI is an AI-powered code editor that provides intelligent code completion, suggestions, and assistance.

### How AI Was Used

1. **Initial Project Setup**
   - Used AI to generate the initial project structure and configuration files (package.json, tsconfig.json, jest.config.js)
   - AI helped set up the TypeScript configuration and build tools

2. **Database Models**
   - AI assisted in creating MongoDB schemas with proper validation and middleware
   - Generated password hashing middleware using bcryptjs

3. **Test-Driven Development**
   - AI was instrumental in writing comprehensive test suites following TDD principles
   - Generated test cases for authentication, sweets management, and inventory operations
   - AI helped structure tests with proper setup, teardown, and edge cases

4. **API Route Implementation**
   - Used AI to generate boilerplate for Express routes
   - AI suggested proper error handling patterns and validation middleware
   - Helped implement role-based authorization logic

5. **Frontend Components**
   - AI generated React component structures and TypeScript interfaces
   - Assisted in creating the authentication context and API service layer
   - Helped implement routing and protected route logic

6. **Code Refactoring**
   - AI suggested improvements for code organization and readability
   - Helped identify and fix potential bugs
   - Suggested best practices for TypeScript usage

7. **Documentation**
   - AI assisted in writing comprehensive README files
   - Helped structure documentation sections clearly

### Reflection on AI Impact

**Positive Impacts:**
- **Speed**: Significantly accelerated development by generating boilerplate code and test structures
- **Quality**: AI suggestions helped catch potential bugs early and follow best practices
- **Learning**: AI explanations helped me understand TypeScript patterns and React hooks better
- **Consistency**: AI helped maintain consistent coding style across the project
- **TDD Support**: AI was particularly helpful in generating comprehensive test cases, ensuring good coverage

**Challenges:**
- Sometimes AI suggestions needed refinement to match specific requirements
- Had to review and understand AI-generated code rather than blindly accepting it
- Some AI suggestions required manual adjustment for the specific use case

**Responsible Usage:**
- I reviewed all AI-generated code before committing
- Added my own logic and business rules on top of AI suggestions
- Used AI as a tool to augment my development, not replace my understanding
- All code was tested thoroughly before deployment
- I understand every line of code in the project, even if AI helped generate it

**Commit Pattern:**
For commits where AI was used, I followed this pattern:
```
feat: Implement user authentication endpoints

Used Cursor AI to generate initial test structure and route boilerplate,
then manually added validation logic and business rules.

Co-authored-by: Cursor AI <cursor@users.noreply.github.com>
```

### Conclusion

AI tools like Cursor significantly enhanced my productivity and code quality. However, I maintained full understanding and ownership of the codebase. The AI served as a powerful pair-programming partner, helping with repetitive tasks and suggesting best practices, while I focused on the business logic, architecture decisions, and ensuring everything works correctly together.

The TDD approach was particularly enhanced by AI, as it could quickly generate comprehensive test cases that I could then refine and ensure they match the actual requirements.

