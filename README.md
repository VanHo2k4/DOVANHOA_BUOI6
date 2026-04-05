# DOVANHOA BUOI6

REST API with authentication and product management.

## Features

- User authentication with JWT
- Role-based authorization (user, mod, admin)
- Product CRUD operations with permissions
- Password change functionality

## Installation

1. Install dependencies: `npm install`
2. Start MongoDB
3. Run the server: `npm start` or `npm run dev`

## API Endpoints

### Auth
- POST /api/auth/login
- POST /api/auth/change-password (requires auth)

### Users
- POST /api/users/register
- GET /api/users (admin, mod)
- GET /api/users/:id (admin)
- PUT /api/users/:id (admin)
- DELETE /api/users/:id (admin)

### Products
- GET /api/products (public)
- POST /api/products (mod, admin)
- PUT /api/products/:id (mod, admin)
- DELETE /api/products/:id (admin)