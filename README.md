# 🛍️ E-Commerce Application

A full-stack MERN e-commerce platform with user authentication, product management, and cart functionality.

## 📑 Table of Contents
1. [Project Overview](#-project-overview)
2. [Technical Architecture](#-technical-architecture)
3. [Features](#-features)
4. [Installation Guide](#-installation-guide)
5. [API Documentation](#-api-documentation)
6. [Database Schema](#-database-schema)
7. [Security Implementation](#-security-implementation)
8. [Deployment](#-deployment)
9. [Testing](#-testing)
10. [UI Preview](#-ui-preview)
11. [License & Contributors](#-license--contributors)

## 🎯 Project Overview

Modern e-commerce solution built with:
- Frontend: React.js 18
- Backend: Node.js & Express.js
- Database: MongoDB Atlas
- Authentication: JWT & bcrypt
- UI: Responsive dark theme

## ⚙️ Technical Architecture

```ascii
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   React Client  │────▶│  Express Server │────▶│  MongoDB Atlas  │
│   (Frontend)    │◀────│   (Backend)     │◀────│   (Database)    │
└─────────────────┘     └─────────────────┘     └─────────────────┘
       ▲     ▼                   ▲     ▼               ▲     ▼
    Context API            JWT & bcrypt           Mongoose ODM
    React Router          REST Endpoints          Data Models
```

### Frontend Architecture
- React.js with Create React App
- Context API for state management
- React Router v6 for navigation
- Axios for API communication
- Custom CSS with dark theme

### Backend Architecture
- Express.js RESTful API
- MVC architecture
- JWT authentication
- MongoDB with Mongoose
- Security middleware (Helmet, CORS)

## 🚀 Features

- **Authentication**
  - User registration/login
  - JWT token management
  - Protected routes

- **Products**
  - Browse products
  - Search functionality
  - Detailed product views

- **Shopping Cart**
  - Add/remove items
  - Quantity management
  - Price calculations
  - Cart persistence

- **UI/UX**
  - Responsive design
  - Dark theme
  - Loading states
  - Error handling

## 📥 Installation Guide

### Prerequisites
```bash
Node.js >= 14.x
MongoDB Atlas account
npm or yarn
```

### Backend Setup
```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Add MongoDB URI and JWT secret to .env

# Start server
npm run dev
```

### Frontend Setup
```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Start development server
npm start
```

## 📡 API Documentation

### Auth Endpoints
```
POST /api/auth/register  - Register new user
POST /api/auth/login     - User login
GET  /api/auth/profile   - Get user profile
```

### Product Endpoints
```
GET    /api/products     - List products
GET    /api/products/:id - Get product
POST   /api/products     - Add product (admin)
PUT    /api/products/:id - Update product (admin)
DELETE /api/products/:id - Delete product (admin)
```

### Cart Endpoints
```
GET    /api/cart         - Get user's cart
POST   /api/cart         - Add to cart
PUT    /api/cart/:id     - Update quantity
DELETE /api/cart/:id     - Remove item
```

## 💾 Database Schema

### User Model
```javascript
{
  username: String,
  email: String,
  password: String, // Hashed
  createdAt: Date
}
```

### Product Model
```javascript
{
  name: String,
  description: String,
  price: Number,
  image: String,
  category: String
}
```

### Cart Model
```javascript
{
  userId: ObjectId,
  items: [{
    productId: ObjectId,
    quantity: Number
  }],
  total: Number
}
```

## 🔒 Security Implementation

- Password hashing (bcrypt)
- JWT authentication
- HTTP-only cookies
- Helmet security headers
- CORS configuration
- Rate limiting
- Input validation
- XSS protection

## 🌐 Deployment

### Backend
1. Configure MongoDB Atlas
2. Set environment variables
3. Deploy to platform (Heroku/AWS)

### Frontend
1. Build production bundle
2. Deploy to static host (Netlify/Vercel)

## 🧪 Testing

### Backend Tests
- Unit tests (Jest)
- API integration tests
- Authentication flow tests

### Frontend Tests
- Component tests (React Testing Library)
- Integration tests
- E2E tests (Cypress)

## 🎨 UI Preview

[Screenshots to be added after initial deployment]

## 📜 License & Contributors

- **License**: MIT
- **Contributors**: [List of contributors]

## 🧩 Prompts Used

1. Initial project structure and setup
2. Authentication implementation
3. Product management system
4. Shopping cart functionality
5. UI/UX design and theme
6. Security implementation
7. Testing setup
8. Documentation generation

---
*Last Updated: November 10, 2025*