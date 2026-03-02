# Ecommerce Application Documentation

## Overview

This is a full-stack ecommerce application with the following features:

- **Product Catalog**: Browse and search products by category
- **Shopping Cart**: Add, update, and remove items
- **JWT Authentication**: Secure user registration and login
- **Stripe Payment**: Complete payment integration
- **Order Management**: Track order history and status
- **API Documentation**: Swagger UI for API exploration

## Tech Stack

### Backend
- **NestJS**: Node.js framework with TypeScript
- **JWT**: Token-based authentication
- **Passport.js**: Authentication middleware
- **Swagger/OpenAPI**: API documentation
- **Stripe**: Payment processing

### Frontend
- **React 19**: UI library
- **Vite**: Build tool
- **TanStack Query**: Data fetching and caching
- **TailwindCSS**: Utility-first CSS framework
- **React Router**: Client-side routing
- **Stripe Elements**: Payment UI components

## Project Structure

```
ecommerce/
├── api/                    # NestJS backend
│   └── src/
│       ├── auth/           # Authentication module
│       ├── users/          # User management
│       ├── products/       # Product catalog
│       ├── cart/           # Shopping cart
│       └── orders/         # Order management
├── frontend/               # React frontend
│   └── src/
│       ├── components/      # Reusable UI components
│       ├── pages/          # Page components
│       ├── lib/            # Utilities and API client
│       └── types/          # TypeScript types
└── documentation.md        # This file
```

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended)
- Stripe account (for payments)

### Environment Variables

Create `.env` files in both api and frontend directories:

**Backend (api/.env)**
```env
JWT_SECRET=your-jwt-secret-key
STRIPE_SECRET_KEY=sk_test_your_stripe_secret
PORT=3000
```

**Frontend (frontend/.env)**
```env
VITE_API_URL=http://localhost:3000
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable
```

### Installation

```bash
# Install backend dependencies
cd api
pnpm install

# Install frontend dependencies
cd ../frontend
pnpm install
```

### Running the Application

```bash
# Start backend (from api directory)
pnpm start:dev

# Start frontend (from frontend directory)
pnpm dev
```

The frontend will be available at `http://localhost:5173`
The backend API will be at `http://localhost:3000`
Swagger documentation at `http://localhost:3000/api/docs`

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /auth/register | Register new user |
| POST | /auth/login | Login user |
| GET | /auth/me | Get current user |

### Products

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /products | Get all products |
| GET | /products/:id | Get product by ID |

### Cart (Protected)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /cart | Get user cart |
| POST | /cart/items | Add item to cart |
| PUT | /cart/items/:productId | Update item quantity |
| DELETE | /cart/items/:productId | Remove item |
| DELETE | /cart | Clear cart |

### Orders (Protected)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /orders | Get user orders |
| GET | /orders/:id | Get order details |
| POST | /orders | Create new order |
| POST | /orders/payment-intent | Create Stripe payment intent |
| POST | /orders/confirm | Confirm payment |

## User Flows

### Registration & Login

1. User visits `/login`
2. Click "Register" to switch to registration form
3. Enter name, email, and password
4. Submit form - JWT token stored in localStorage
5. Redirected to home page

### Shopping Flow

1. Browse products at `/products`
2. Click "Add to Cart" on desired items
3. View cart at `/cart`
4. Adjust quantities or remove items
5. Click "Proceed to Checkout"
6. Enter card details in Stripe form
7. Complete payment
8. View order at `/orders`

## Security

- Passwords are hashed using bcrypt
- JWT tokens expire after 24 hours
- Protected routes require valid JWT
- CORS configured for frontend origin
- Input validation using class-validator

## Stripe Integration

1. User creates an order
2. Backend creates Stripe PaymentIntent
3. Frontend receives client_secret
4. User enters card details via Stripe Elements
5. Frontend confirms payment
6. Backend verifies and updates order status

## Swagger Documentation

Access Swagger UI at `http://localhost:3000/api/docs` when the backend is running. This provides:

- Interactive API documentation
- Request/response examples
- Ability to test endpoints directly
- OpenAPI 3.0 specification

## Development Notes

- The backend uses in-memory storage for demo purposes
- In production, replace with a database (PostgreSQL, MongoDB, etc.)
- Stripe test keys should be used in development
- JWT secret should be changed in production
