# 📚 Bookstore Application

A modern, full-stack Bookstore application featuring a responsive user interface built with **React**, **Vite**, and **Tailwind CSS**, and a robust REST API backend powered by **Node.js**, **Express**, and **MongoDB**.

The application supports three roles: **Customers** (who browse books, manage a cart, and place orders), **Organizers** (who manage books they own), and **Admins** (who manage the entire system, including user accounts, orders, and all books).

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19 (via Vite)
- **Styling:** Tailwind CSS (with Custom animations)
- **UI Components:** Radix UI primitives & Lucide Icons
- **Routing:** React Router DOM (v7)
- **State Management:** React Context API (Auth and Cart Contexts)
- **Notifications:** Sonner

### Backend
- **Runtime:** Node.js
- **Framework:** Express (v5)
- **Database:** MongoDB via Mongoose
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs (password hashing)
- **Middleware & Utilities:** CORS, Morgan (logger), Compression

---

## ✨ Features

### 👤 User Roles & Access
*   **Customer:**
    *   Browse and search the entire book catalog.
    *   Filter books by genre, rating, price, and stock status.
    *   Select book formats (Paperback, Hardcover, Kindle/E-book) with dynamic pricing.
    *   Persistent Shopping Cart (saved to LocalStorage).
    *   Secure checkout and order placement.
    *   View order history and track order statuses.
    *   Manage user profile and update account details.
*   **Organizer (Publisher/Vendor):**
    *   Access to the **Organizer Dashboard**.
    *   Manage inventory: Add new books, update book details (title, description, price, stock, cover image), and delete books.
    *   Can only modify or delete books they have created.
*   **Admin:**
    *   Access to the full **Admin Dashboard**.
    *   Global Bookstore Overview (Total users, total books, total orders, total revenue).
    *   Manage all books (edit or delete any book in the database).
    *   Manage all user accounts (change roles, block/unblock, delete users).
    *   Track and manage all customer orders (view details, update shipping status).

---

## 📁 Directory Structure

```
Bookstore/
├── Backend/                    # Node.js + Express backend server
│   ├── config/                 # Configuration files (DB connection)
│   ├── controllers/            # Controller logic for endpoints
│   ├── middleware/             # Express middlewares (Auth, validation)
│   ├── models/                 # Mongoose schemas/models (User, Book, Order)
│   ├── routes/                 # Express API routes
│   ├── utils/                  # Helper utilities
│   ├── .env                    # Environment variables configuration
│   ├── seed.js                 # Database seeding script (20 books, admin, organizers)
│   └── server.js               # Application entry point
│
└── Frontend/                   # React + Vite frontend application
    ├── src/
    │   ├── assets/             # Images, styles, and other assets
    │   ├── components/         # Reusable UI components (Navbar, BookCard, etc.)
    │   ├── context/            # React contexts (AuthContext, CartContext)
    │   ├── lib/                # Shared utilities & classname mergers
    │   ├── pages/              # Application pages/views (Admin, Home, Cart, etc.)
    │   ├── App.jsx             # Main routing component
    │   └── main.jsx            # React root mount point
    ├── tailwind.config.js      # Tailwind customization
    └── vite.config.js          # Vite config & Backend proxy configuration
```

---

## 🚀 Getting Started

Follow these steps to set up and run the application locally.

### Prerequisites
- Node.js installed on your machine
- MongoDB instance (local server or MongoDB Atlas cluster URI)

---

### 1. Backend Setup

1. Navigate to the `Backend` directory:
   ```bash
   cd Backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create or configure your `.env` file inside the `Backend` directory. A sample configuration:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_uri
   JWT_SECRET=your_jwt_secret_key
   ```

4. Seed the database with sample data (includes 20 books, 1 Admin, and 2 Organizers):
   ```bash
   node seed.js
   ```

5. Start the backend development server (runs with nodemon):
   ```bash
   npm run dev
   ```
   The backend API will be available at `http://localhost:5000`.

---

### 2. Frontend Setup

1. Open a new terminal and navigate to the `Frontend` directory:
   ```bash
   cd Frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend will run at `http://localhost:5173`. Any API calls to `/api/*` will be proxied automatically to `http://localhost:5000` via the Vite configuration proxy rules.

---

## 🔑 Test Credentials

If you seeded the database using `node seed.js`, you can use the following preconfigured accounts to test role-based access:

| Role | Email | Password |
|---|---|---|
| **Admin** | `admin@bookstore.com` | `password123` |
| **Organizer 1** | `org1@bookstore.com` | `password123` |
| **Organizer 2** | `org2@bookstore.com` | `password123` |

*Alternatively, register a new account on the frontend which defaults to the **Customer** role.*

---

## 🔌 API Endpoints

### Auth
*   `POST /api/auth/register` - Create a new user account (Customer role by default)
*   `POST /api/auth/login` - Authenticate user & return token
*   `GET /api/auth/profile` - Get logged-in user profile details (requires token)

### Books
*   `GET /api/books` - Retrieve all books (supports query parameters for genre, search, price)
*   `GET /api/books/:id` - Retrieve a single book's details
*   `POST /api/books` - Add a new book (requires Organizer/Admin auth)
*   `PUT /api/books/:id` - Update a book (requires creator Organizer/Admin auth)
*   `DELETE /api/books/:id` - Delete a book (requires creator Organizer/Admin auth)

### Orders
*   `POST /api/orders` - Place a new order
*   `GET /api/orders` - Retrieve orders (Customers see their own orders, Admins see all)
*   `GET /api/orders/:id` - Retrieve specific order details
*   `PUT /api/orders/:id/status` - Update order shipping/delivery status (Admins only)

### Users
*   `GET /api/users` - Retrieve all users (Admins only)
*   `PUT /api/users/:id/role` - Update a user's role (Admins only)
*   `DELETE /api/users/:id` - Delete a user account (Admins only)

---

## Video Link
https://drive.google.com/drive/folders/1nXNAVByMThfOfT7uHHXihFL1qfotkroL?usp=drive_link
