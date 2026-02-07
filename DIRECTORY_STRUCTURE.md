# 📁 OceanLink Complete Directory Structure

```
oceanlink/
│
├── 📂 frontend/                          # React Frontend Application
│   ├── 📂 public/
│   │   └── ocean-icon.svg               # (Add your ocean icon)
│   │
│   ├── 📂 src/
│   │   ├── 📂 components/               # Reusable React Components
│   │   │   ├── Navbar.jsx              # Navigation bar with glassmorphic design
│   │   │   ├── ChatBot.jsx             # Multilingual AI chatbot (EN/HI/TA/BN)
│   │   │   └── BubbleBackground.jsx    # Animated underwater bubble effect
│   │   │
│   │   ├── 📂 pages/                    # Page Components
│   │   │   ├── Home.jsx                # Landing page with SDG 14 intro
│   │   │   ├── Login.jsx               # User login with glassmorphic form
│   │   │   ├── Register.jsx            # User registration (3 roles)
│   │   │   ├── Dashboard.jsx           # Role-based dashboard
│   │   │   ├── Marketplace.jsx         # P2P fish marketplace
│   │   │   ├── GarbageMap.jsx          # Geospatial garbage reporting map
│   │   │   └── KnowledgeHub.jsx        # SDG-14 educational content
│   │   │
│   │   ├── 📂 context/                  # React Context API
│   │   │   └── AuthContext.jsx         # Authentication state management
│   │   │
│   │   ├── App.jsx                     # Main app component with routing
│   │   ├── main.jsx                    # React entry point
│   │   └── index.css                   # Global styles + Tailwind + animations
│   │
│   ├── index.html                       # HTML entry point
│   ├── package.json                     # Frontend dependencies
│   ├── vite.config.js                   # Vite configuration
│   ├── tailwind.config.js               # Tailwind CSS config (Deep Sea theme)
│   └── postcss.config.js                # PostCSS configuration
│
├── 📂 backend/                           # Node.js + Express Backend
│   ├── 📂 config/
│   │   └── db.js                       # MongoDB connection setup
│   │
│   ├── 📂 middleware/
│   │   ├── auth.js                     # JWT authentication middleware
│   │   └── errorHandler.js            # Centralized error handling
│   │
│   ├── 📂 models/                       # Mongoose Schemas
│   │   ├── User.js                     # User model (fisher/buyer/official)
│   │   ├── Listing.js                  # Fish listing model
│   │   └── GarbageReport.js            # Garbage report model (geospatial)
│   │
│   ├── 📂 routes/                       # API Route Handlers
│   │   ├── auth.js                     # POST /register, /login
│   │   ├── listings.js                 # GET/POST listings, purchase
│   │   ├── garbageReports.js           # GET/POST reports, mark cleaned
│   │   ├── dashboard.js                # GET user stats
│   │   └── chatbot.js                  # POST chatbot queries (multilingual)
│   │
│   ├── server.js                        # Express server entry point
│   ├── package.json                     # Backend dependencies
│   └── .env.example                     # Environment variables template
│
├── README.md                             # Project documentation
├── DIRECTORY_STRUCTURE.md               # This file
└── package.json                          # Root package.json (optional)

```

## 📋 File Descriptions

### Frontend Components

#### `Navbar.jsx`
- Glassmorphic navigation bar
- Dynamic links based on auth state
- Gradient logo with hover effects
- Role-based menu items

#### `ChatBot.jsx`
- Floating chat button with bio-glow effect
- Multilingual support (4 languages)
- Endangered species detection with red pulsing warning
- Real-time fish market data responses

#### `BubbleBackground.jsx`
- Animated floating bubbles
- Creates underwater atmosphere
- Performance-optimized with cleanup

### Frontend Pages

#### `Home.jsx`
- Hero section with gradient text
- Feature cards with hover effects
- Call-to-action buttons
- SDG 14 introduction

#### `Marketplace.jsx`
- Grid of fish listings with hover-to-expand
- Create listing form (fishers only)
- Purchase functionality
- Sustainability score display

#### `GarbageMap.jsx`
- Leaflet.js interactive map
- Click-to-pin garbage locations
- Severity level selection
- Real-time marker updates

#### `Dashboard.jsx`
- Role-specific content
- Stats cards (score, points, actions)
- Pending reports for officials
- User's listings for fishers

#### `KnowledgeHub.jsx`
- SDG 14 information
- Endangered species list
- Best practices for fishers
- Conservation guidelines

### Backend Routes

#### `auth.js`
- User registration with role selection
- Login with JWT token generation
- Password hashing with bcrypt

#### `listings.js`
- Get all available listings
- Create listing (fisher only)
- Purchase listing
- Get user's listings

#### `garbageReports.js`
- Get all reports
- Create new report with geolocation
- Mark as cleaned (official only)
- Award points to reporter

#### `dashboard.js`
- Get user statistics
- Calculate sustainability score
- Count completed actions

#### `chatbot.js`
- Process multilingual queries
- Return market data
- Provide sustainability advice

### Backend Models

#### `User.js`
- name, email, password
- role: fisher/buyer/official
- sustainabilityScore, points
- Timestamps

#### `Listing.js`
- seller, buyer (refs)
- species, quantity, price
- status: available/sold/cancelled
- Timestamps

#### `GarbageReport.js`
- reportedBy, cleanedBy (refs)
- location (GeoJSON Point)
- description, severity
- status: pending/cleaned
- Timestamps

### Backend Middleware

#### `auth.js`
- Verify JWT token from Authorization header
- Decode user info
- Attach to req.user

#### `errorHandler.js`
- Catch all errors
- Return consistent JSON responses
- Log errors for debugging
- Handle Mongoose errors

## 🎨 Styling Architecture

### Tailwind Config
- Custom color palette (Deep Sea theme)
- Custom animations (pulse-glow, float, shimmer)
- Extended utilities

### Global CSS
- Glassmorphism classes (.glass, .glass-strong)
- Bioluminescent glow effects (.bio-glow, .bio-glow-red)
- Smooth transitions (.transition-smooth)
- Bubble animations
- Custom scrollbar styling

## 🔐 Authentication Flow

1. User registers → Password hashed → JWT generated
2. User logs in → Credentials verified → JWT returned
3. Frontend stores JWT in localStorage
4. JWT sent in Authorization header for protected routes
5. Backend middleware verifies JWT → Attaches user to req

## 🗺️ Geospatial Features

- MongoDB 2dsphere index on GarbageReport.location
- GeoJSON Point format: [longitude, latitude]
- Leaflet.js for interactive mapping
- Click-to-pin functionality
- Marker clustering (future enhancement)

## 🌐 Multilingual System

- Language selector in chatbot
- Translation objects for each language
- Keyword matching for responses
- Supports: English, Hindi, Tamil, Bengali

## 🏆 Gamification System

- Points awarded for:
  - Reporting garbage (+50 points)
  - Sustainable listings
  - Completed purchases
- Sustainability score increases with:
  - Cleaned reports (+5)
  - Positive ratings
  - Sustainable practices

## 🚀 Deployment Checklist

- [ ] Set production MongoDB URI
- [ ] Change JWT_SECRET to strong random string
- [ ] Set NODE_ENV=production
- [ ] Build frontend: `npm run build`
- [ ] Configure CORS for production domain
- [ ] Set up SSL/HTTPS
- [ ] Configure environment variables on hosting platform
- [ ] Test all API endpoints
- [ ] Verify map functionality
- [ ] Test multilingual chatbot

## 📦 Dependencies Summary

### Frontend
- react, react-dom, react-router-dom
- axios, jwt-decode
- react-leaflet, leaflet
- react-icons
- tailwindcss, autoprefixer, postcss
- vite

### Backend
- express, cors, dotenv
- mongoose
- jsonwebtoken, bcryptjs
- nodemon (dev)

---

**Total Files**: 30+ files
**Lines of Code**: ~3000+ LOC
**Technologies**: React, Node.js, Express, MongoDB, Tailwind CSS, Leaflet.js
