# Creative Layout — Architecture & Construction Portfolio

A bespoke portfolio website for **Creative Layout**, an architecture and construction studio led by Ar. Prashant Ambilkar. This application showcases projects, details the studio's process, and manages client enquiries through a secure admin dashboard.

![Project Preview](/public/logo.png)

## 🏗️ Tech Stack

**Frontend**

- **React 19** (Vite)
- **CSS3** (Custom "Quiet Monumentalism" Design System)
- **React Router v7**

**Backend**

- **Node.js & Express**
- **PostgreSQL** (via `pg` driver)
- **Multer** (Image Uploads)
- **Nodemailer** (Email Notifications)
- **JWT** (Authentication)

## ✨ Key Features

- **Cinematic Frontend**: Immersive animations, responsive layout, and a premium "dark mode" aesthetic.
- **Dynamic Portfolio**: Filterable project gallery with detailed view pages.
- **Admin Dashboard**:
  - Secure Login (JWT + Rate Limiting).
  - **Project Management**: Create, Edit, Delete projects with multi-image uploads.
  - **Enquiry Management**: View and manage contact form submissions.
- **Contact System**: Public contact form with automatic email notifications to the admin.

## 🚀 Getting Started

### 1. Prerequisites

- Node.js (v18+)
- PostgreSQL Database (Local or Cloud like Neon/Supabase)

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
# Backend Server
PORT=5000
VITE_API_URL=http://localhost:5000

# Database (PostgreSQL)
DATABASE_URL=postgresql://user:password@localhost:5432/creativelayout

# Authentication (Admin)
ADMIN_USERNAME=admin
ADMIN_PASSWORD_HASH=... # Generate using bcrypt
JWT_SECRET=your_super_secret_key

# Email (Nodemailer)
EMAIL_SERVICE=gmail
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_TO=recipient@example.com
```

### 3. Installation

```bash
# Install dependencies for both client and server
npm install
```

### 4. Database Setup

The server automatically initializes the necessary tables (`projects`, `enquiries`, `users`) on the first run via `server/db.js`. Ensure your `DATABASE_URL` is correct.

### 5. Running the Application

You need to run both the backend server and the frontend client.

```bash
# Terminal 1: Start Backend
npm run server
# Runs on http://localhost:5000

# Terminal 2: Start Frontend
npm run dev
# Runs on http://localhost:5173
```

## 📂 Project Structure

```
├── public/              # Static assets (favicons, logos)
├── server/              # Backend Logic
│   ├── routes/          # API Endpoints (Auth, Projects, Enquiries)
│   ├── db.js            # Database connection & Init
│   ├── email.js         # Nodemailer setup
│   └── index.js         # Server entry point
├── src/                 # React Frontend
│   ├── components/      # Reusable UI (Navbar, Cards, etc.)
│   ├── pages/
│   │   ├── admin/       # Protected Admin Pages
│   │   └── ...          # Public Pages (Home, Projects, etc.)
│   ├── api.js           # Axios instance & API calls
│   └── index.css        # Global variables & Typography
└── uploads/             # Directory for uploaded project images
```

## 🛡️ Admin Access

Access the admin panel at `/admin/login`.
Default credentials should be set in your `.env` file.

---

**Creative Layout** — _Designing spaces that endure._
