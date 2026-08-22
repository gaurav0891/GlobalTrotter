# 🌍 GlobalTrotter

> **EXPLORE. PLAN. DISCOVER.** — Your ultimate travel companion for discovering top destinations, planning day-by-day itineraries, tracking trip calendars, and connecting with global travelers.

![GlobalTrotter Banner](frontend/public/logo.svg)

---

## 🌟 Features

- **🌍 Destination Catalog & Rankings**: Browse 50+ top-ranked destinations across India and international regions complete with ratings, daily budget estimates, best times to visit, and highlights.
- **🗺️ Intelligent Trip Planner & Itineraries**: Create and manage detailed trips with day-by-day activity timelines, budget tracking, and packing lists.
- **📅 Visual Travel Calendar**: Access an interactive calendar view mapping out past, current, and upcoming travel plans.
- **👥 Community Feed**: Connect with fellow trotters, share travel experiences, and interact with community posts.
- **👤 Profile & Photo Management**: Customize user profiles with custom avatars, travel bios, and contact details.
- **🛡️ Admin Control Panel**: Manage destination catalog entries, platform users, and community posts seamlessly.
- **🎨 Glassmorphic Dark UI**: Designed with a sleek, responsive glassmorphism dark aesthetic, micro-interactions, and custom vector SVG branding.

---

## 🛠️ Technology Stack

### **Frontend**
- **Framework / Bundler**: [Vite](https://vitejs.dev/)
- **Logic & Routing**: Client-side Single-Page Application (SPA) with Vanilla JS (ES Modules)
- **Styling**: Vanilla CSS Design System featuring CSS variables, modern flex/grid layouts, dynamic glassmorphism, and responsive media queries
- **Icons**: [Lucide Icons](https://lucide.dev/)

### **Backend**
- **Runtime**: Node.js
- **Web Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs password hashing
- **File Uploads**: Multer static file middleware

---

## 📁 Repository Structure

```text
GlobalTrotter/
├── backend/
│   ├── config/             # Database connection setup (db.js)
│   ├── controllers/        # API request handlers (Auth, Trip, Destination, etc.)
│   ├── middleware/         # Auth verification and central error handling
│   ├── models/             # Mongoose schemas (User, Trip, Destination, CommunityPost)
│   ├── routes/             # Express API route declarations
│   ├── uploads/            # Static image uploads directory
│   ├── seedDestinations.js # Destination catalog seeder script
│   ├── server.js           # Backend entry point
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/             # Static public assets (logo.svg, favicon.svg)
│   ├── src/
│   │   ├── assets/         # App asset images
│   │   ├── pages/          # SPA page modules (Home, Trips, Calendar, Community, etc.)
│   │   ├── styles/         # CSS design tokens, layout, components, and animations
│   │   ├── utils/          # Helper modules (photo search, date formatters)
│   │   ├── api.js          # API client wrapper
│   │   ├── main.js         # Frontend app boot & Navbar builder
│   │   ├── router.js       # Hash-based client router
│   │   └── store.js        # Global state management
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [npm](https://www.npmjs.com/)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas connection URI)

---

### 1. Clone the Repository
```bash
git clone https://github.com/gaurav0891/GlobalTrotter.git
cd GlobalTrotter
```

---

### 2. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/globetrotter
   JWT_SECRET=your_super_secret_jwt_key
   JWT_EXPIRE=7d
   ```
4. (Optional) Seed the catalog with initial destination data:
   ```bash
   node seedDestinations.js
   ```
5. Start the backend server:
   ```bash
   npm start
   ```
   *The server will start on `http://localhost:5000`.*

---

### 3. Frontend Setup
1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The web app will open at `http://localhost:3000`.*

---

## 📡 API Endpoints Overview

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new traveler account |
| `POST` | `/api/auth/login` | Authenticate user & receive JWT |
| `GET` | `/api/destinations/regional` | Fetch top-ranked regional & international destinations |
| `GET` | `/api/destinations/search` | Search destinations by query/category |
| `GET` | `/api/trips` | Get user's trip list |
| `POST` | `/api/trips` | Create a new trip plan |
| `GET` | `/api/community` | Retrieve community feed posts |
| `POST` | `/api/community` | Publish a new community post |
| `GET` | `/api/users/profile` | Get logged-in user profile details |

---

## 📝 License
Distributed under the MIT License. See `LICENSE` for details.

---

Made with ❤️ by the **GlobalTrotter** Team.