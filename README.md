# 🛍️ ShopLux — Full-Stack Ecommerce Website

A production-ready ecommerce platform built with React + Node.js + MongoDB, featuring Google OAuth, email/SMS notifications, cart persistence, and an admin dashboard.

---

## ✨ Features

- **Google OAuth Authentication** via Passport.js
- **Local Email/Password Authentication** with JWT
- **Shopping Cart** persisted in MongoDB per user
- **Email Notifications** via Nodemailer (order confirmations, status updates, welcome emails)
- **SMS Notifications** via Twilio (order confirmation + status updates)
- **Admin Dashboard** with order management, user management, product CRUD, and analytics
- **Product Reviews & Ratings**
- **Multi-step Checkout** with address & payment selection
- **Order Tracking** with status timeline
- **Responsive UI** with premium design

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- Gmail account (for email notifications)
- Twilio account (for SMS) — optional
- Google Cloud Console project (for OAuth)

---

### 1. Clone / Extract

```bash
cd ecommerce
```

---

### 2. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your credentials
npm run dev
```

---

### 3. Frontend Setup

```bash
cd ../frontend
npm install
npm start
```

App runs at: **http://localhost:3000**  
API runs at: **http://localhost:5000**

---

### 4. Seed Sample Products

Once the server is running:
```
POST http://localhost:5000/api/seed
```
Or click "Seed Products" in the Admin Dashboard.

---

### 5. Create Admin User

Register a user via the website, then update their role in MongoDB:
```js
db.users.updateOne({ email: "your@email.com" }, { $set: { role: "admin" } })
```

Or use the Admin Dashboard → Users tab to promote any user.

---

## 🔧 Configuration (.env)

| Variable | Description |
|----------|-------------|
| `MONGO_URI` | MongoDB connection string |
| `SESSION_SECRET` | Random secret for sessions |
| `JWT_SECRET` | Random secret for JWT tokens |
| `GOOGLE_CLIENT_ID` | From Google Cloud Console |
| `GOOGLE_CLIENT_SECRET` | From Google Cloud Console |
| `GOOGLE_CALLBACK_URL` | `http://localhost:5000/api/auth/google/callback` |
| `EMAIL_USER` | Gmail address |
| `EMAIL_PASS` | Gmail App Password (not regular password) |
| `TWILIO_ACCOUNT_SID` | From Twilio Console (optional) |
| `TWILIO_AUTH_TOKEN` | From Twilio Console (optional) |
| `TWILIO_PHONE_NUMBER` | Your Twilio phone number (optional) |

---

## 📦 Project Structure

```
ecommerce/
├── backend/
│   ├── config/
│   │   ├── db.js              # MongoDB connection
│   │   ├── passport.js        # Google OAuth strategy
│   │   └── notifications.js   # Email + SMS helpers
│   ├── middleware/
│   │   └── auth.js            # JWT + role middleware
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── auth.js            # Login, register, Google OAuth, profile
│   │   ├── products.js        # CRUD + reviews
│   │   ├── cart.js            # Cart operations (saved to MongoDB)
│   │   ├── orders.js          # Place + track orders
│   │   └── admin.js           # Dashboard stats, user management
│   ├── server.js              # Express app entry point
│   └── .env.example
│
└── frontend/
    └── src/
        ├── context/
        │   ├── AuthContext.js  # Auth state + JWT handling
        │   └── CartContext.js  # Cart state synced with backend
        ├── components/
        │   ├── Navbar.js
        │   ├── Footer.js
        │   └── ProductCard.js
        └── pages/
            ├── HomePage.js
            ├── LoginPage.js        # Google + email login
            ├── RegisterPage.js
            ├── ProductsPage.js     # Filter, search, paginate
            ├── ProductDetailPage.js # Reviews, add to cart
            ├── CartPage.js
            ├── CheckoutPage.js     # Multi-step with address + payment
            ├── OrdersPage.js       # My orders + order detail
            ├── AdminDashboard.js   # Full admin panel
            └── AuthPages.js        # OAuth callback + profile
```

---

## 🔐 Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable **Google+ API** or **Google Identity**
4. Go to **Credentials** → Create **OAuth 2.0 Client ID**
5. Set authorized redirect URI: `http://localhost:5000/api/auth/google/callback`
6. Copy **Client ID** and **Client Secret** to `.env`

---

## 📧 Gmail App Password Setup

1. Enable 2FA on your Google account
2. Go to Google Account → Security → App passwords
3. Generate a password for "Mail"
4. Use that as `EMAIL_PASS` in `.env`

---

## 📱 Twilio SMS Setup (Optional)

1. Sign up at [twilio.com](https://www.twilio.com)
2. Get a free phone number
3. Copy Account SID, Auth Token, and phone number to `.env`
4. Ensure users have phone numbers in their profiles

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Styling | Pure CSS with CSS Variables |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose |
| Authentication | Passport.js (Google OAuth), JWT |
| Sessions | express-session + connect-mongo |
| Email | Nodemailer (Gmail SMTP) |
| SMS | Twilio |
| Payments | Ready for Stripe integration |

---

## 🌐 API Endpoints

```
POST   /api/auth/register          Register new user
POST   /api/auth/login             Login with email/password
GET    /api/auth/google            Initiate Google OAuth
GET    /api/auth/google/callback   Google OAuth callback
GET    /api/auth/me                Get current user
PUT    /api/auth/profile           Update profile

GET    /api/products               List products (filter, sort, paginate)
GET    /api/products/:id           Get product details
POST   /api/products               Create product (admin)
PUT    /api/products/:id           Update product (admin)
DELETE /api/products/:id           Soft-delete product (admin)
POST   /api/products/:id/reviews   Add review

GET    /api/cart                   Get user's cart
POST   /api/cart/add               Add item to cart
PUT    /api/cart/update            Update item quantity
DELETE /api/cart/remove/:id        Remove item
DELETE /api/cart/clear             Clear cart

POST   /api/orders                 Place order
GET    /api/orders/my              Get my orders
GET    /api/orders/:id             Get order detail
GET    /api/orders                 All orders (admin)
PUT    /api/orders/:id/status      Update order status (admin)

GET    /api/admin/stats            Dashboard analytics (admin)
GET    /api/admin/users            All users (admin)
PUT    /api/admin/users/:id        Update user role (admin)

POST   /api/seed                   Seed sample products (dev only)
```
