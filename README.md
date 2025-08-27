# Car Doctor Pro

Live Link: https://my-app-one-rho-50.vercel.app/


A full-stack **Car Service Management Platform** built with **Next.js (App Router)** for the frontend, **Node.js + Express** for the backend, and **MongoDB** as the database. This project includes authentication using **NextAuth**, dynamic routing, middleware, and advanced features for service management.

---

## Features

### Frontend (Next.js)
- **App Router** structure for scalable routing.
- **Dynamic Routes** for service pages and user profiles.
- **NextAuth.js** integration for authentication and session management.
- **Protected Routes** using custom middleware.
- **Responsive UI** with modern design and accessibility.
- **Search & Filter** Incomplete.
- **Service Booking** and management features.
- **Notifications** Incomplete.
- **Theming & Dark Mode** Incomplete.

### Backend (Node.js + Express)
- **RESTful API** endpoints for services, users, bookings, and payments.
- **JWT-based authentication** (Incomplete).
- **Middleware** for authentication, authorization, and logging.
- **CRUD Operations** for services, users, and bookings.
- **Error Handling** middleware for robust backend functionality.
- **Stripe/Payment Integration** (Incomplete).
- **Email Notifications** (Incomplete).

### Database (MongoDB)
- **User Management** including roles (Admin, User, Service Provider).
- **Service Management** for adding, editing, deleting car services.
- **Booking Management** to track service appointments.
- **Activity Logs** for auditing purposes.
- **Optimized Schemas** with Mongoose.

### Dev & Deployment
- **Environment Variables** for secrets and database connection.
- **ESLint & Prettier** configured for code quality.
- **Cross-Origin Resource Sharing (CORS)** enabled.
- **Deployment-ready** for Vercel (frontend) and Render/Heroku (backend).

---

## Project Structure

```text
car-doctor-pro/
├─ frontend/              # Next.js App Router
│  ├─ app/
│  │  ├─ dashboard/       # Protected Dashboard routes
│  │  ├─ services/        # Dynamic routes for services
│  │  └─ api/             # Next.js API routes (optional)
│  ├─ components/         # Reusable UI components
│  ├─ middleware.ts       # Route protection
│  └─ styles/
├─ backend/               # Node.js + Express
│  ├─ controllers/
│  ├─ models/
│  ├─ routes/
│  ├─ middleware/
│  └─ index.js
├─ .env                   # Environment variables
└─ README.md




git clone https://github.com/mdnur3330/car-doctor-pro.git
cd car-doctor-pro


npm install

NEXTAUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=xxxx
GOOGLE_CLIENT_SECRET=xxxx
NEXT_PUBLIC_API_URL=http://localhost:5000/api

