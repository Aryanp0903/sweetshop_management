# Sweet Shop Management System - Frontend

A modern React frontend built with TypeScript and Vite for the Sweet Shop Management System.

## Features

- **User Authentication**: Login and registration pages
- **Dashboard**: Overview and navigation
- **Sweets Management**: View, search, and manage sweets
- **Inventory Operations**: Purchase and restock sweets
- **Admin Features**: Delete sweets, restock, and edit sweets (admin only)
- **Responsive Design**: Modern, clean UI with smooth interactions

## Technology Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **State Management**: React Query
- **Styling**: CSS

## Project Structure

```
Frontend/
├── src/
│   ├── contexts/
│   │   └── AuthContext.tsx     # Authentication context
│   ├── pages/
│   │   ├── Login.tsx            # Login page
│   │   ├── Register.tsx         # Registration page
│   │   ├── Dashboard.tsx        # Dashboard page
│   │   ├── SweetsList.tsx        # Sweets listing page
│   │   ├── AddSweet.tsx          # Add sweet page
│   │   └── EditSweet.tsx         # Edit sweet page
│   ├── services/
│   │   └── api.ts               # API service layer
│   ├── App.tsx                  # Main app component
│   ├── App.css                  # App styles
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables** (optional):
   Create a `.env` file in the Frontend directory:
   ```env
   VITE_API_URL=http://localhost:3000/api
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

   The frontend will start on `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Pages

### Login
- User authentication with email and password
- Redirects to dashboard on successful login
- Link to registration page

### Register
- New user registration
- Validates username, email, and password
- Auto-login after registration

### Dashboard
- Overview page with navigation links
- Displays user information and role
- Quick access to sweets management

### Sweets List
- View all available sweets in a grid layout
- Search functionality (name, category, price range)
- Purchase sweets (decreases quantity)
- Stock indicators (low/medium/high)
- Admin: Edit, Restock, and Delete sweets
- Responsive card-based design

### Add Sweet
- Form to add new sweets
- Validates required fields
- Redirects to sweets list after successful creation

### Edit Sweet
- Form to update existing sweets
- Pre-populated with current sweet data
- Admin only feature

## API Integration

The frontend communicates with the backend API through the `api.ts` service layer. All API calls include JWT authentication tokens automatically.

## Authentication

- JWT tokens are stored in localStorage
- Tokens are automatically included in API requests
- Protected routes redirect to login if not authenticated

## User Roles

- **user**: Can view, create, update sweets, and purchase
- **admin**: All user permissions plus delete, restock, and edit operations

## Design Features

- Clean, modern UI with card-based layouts
- Hover effects on interactive elements
- Color-coded stock indicators
- Disabled states for out-of-stock items
- Responsive grid layouts
- Smooth transitions and animations

