# 🚀 OceanLink Setup Guide

Complete step-by-step guide to get OceanLink running for your hackathon demo.

## Prerequisites

Before starting, ensure you have:

- ✅ **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- ✅ **MongoDB** - Local installation or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account
- ✅ **Git** (optional) - For version control
- ✅ **Code Editor** - VS Code recommended

## 📥 Installation Steps

### Step 1: Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
# Copy .env.example to .env
cp .env.example .env
```

### Step 2: Configure Environment Variables

Edit `backend/.env`:

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/oceanlink
# OR for MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/oceanlink

# JWT Secret (change this to a random string)
JWT_SECRET=your_super_secret_jwt_key_min_32_characters_long

# Server Port
PORT=5000

# Environment
NODE_ENV=development
```

### Step 3: Start Backend Server

```bash
# From backend folder
npm run dev

# You should see:
# 🌊 OceanLink server running on port 5000
# MongoDB Connected: ...
```

### Step 4: Frontend Setup

Open a **new terminal** window:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install
```

### Step 5: Start Frontend Development Server

```bash
# From frontend folder
npm run dev

# You should see:
# VITE ready in XXX ms
# ➜ Local: http://localhost:3000/
```

### Step 6: Access the Application

Open your browser and navigate to:
```
http://localhost:3000
```

## 🧪 Testing the Application

### 1. Register a New User

- Click "Register" in the navbar
- Fill in the form:
  - Name: Test Fisher
  - Email: fisher@test.com
  - Password: password123
  - Role: Fisher
- Click "Register"

### 2. Test the Marketplace

- Navigate to "Marketplace"
- Click "New Listing" (as Fisher)
- Create a fish listing:
  - Species: Tuna
  - Quantity: 50
  - Price: 800
  - Description: Fresh catch from sustainable waters
- Submit the listing

### 3. Test the Chatbot

- Click the chat icon (bottom right)
- Select language (English/Hindi/Tamil/Bengali)
- Try these queries:
  - "What are the current fish prices?"
  - "Tell me about bluefin tuna" (should trigger endangered warning)
  - "What are sustainable fishing practices?"

### 4. Test Garbage Map

- Navigate to "Garbage Map"
- Click "Report Garbage"
- Click anywhere on the map to select location
- Fill in description and severity
- Submit report

### 5. Test Official Dashboard

- Logout and register as "official" role
- Login with official account
- Navigate to Dashboard
- Mark garbage reports as "Cleaned"
- Verify points are awarded

## 🐛 Troubleshooting

### MongoDB Connection Error

**Error**: `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution**:
```bash
# Start MongoDB service
# On Windows:
net start MongoDB

# On Mac:
brew services start mongodb-community

# On Linux:
sudo systemctl start mongod
```

### Port Already in Use

**Error**: `Port 5000 is already in use`

**Solution**:
```bash
# Change PORT in backend/.env to different port
PORT=5001

# Or kill the process using the port
# On Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -ti:5000 | xargs kill -9
```

### Frontend Not Connecting to Backend

**Error**: Network errors or 404 on API calls

**Solution**:
- Verify backend is running on port 5000
- Check `frontend/vite.config.js` proxy settings
- Ensure CORS is enabled in backend

### JWT Token Errors

**Error**: `Token is not valid`

**Solution**:
- Clear localStorage in browser DevTools
- Logout and login again
- Verify JWT_SECRET is set in backend/.env

## 📦 Building for Production

### Backend Production Build

```bash
cd backend

# Set environment to production
# Edit .env: NODE_ENV=production

# Start with PM2 (recommended)
npm install -g pm2
pm2 start server.js --name oceanlink-api

# Or start normally
npm start
```

### Frontend Production Build

```bash
cd frontend

# Build for production
npm run build

# Output will be in frontend/dist/

# Preview production build
npm run preview
```

## 🌐 Deployment Options

### Backend Deployment

**Option 1: Heroku**
```bash
# Install Heroku CLI
heroku login
heroku create oceanlink-api
git push heroku main
heroku config:set MONGO_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret
```

**Option 2: Railway**
- Connect GitHub repo
- Set environment variables
- Deploy automatically

**Option 3: DigitalOcean/AWS**
- Set up Node.js droplet/EC2
- Clone repo
- Install dependencies
- Use PM2 for process management

### Frontend Deployment

**Option 1: Vercel**
```bash
npm install -g vercel
cd frontend
vercel
```

**Option 2: Netlify**
- Connect GitHub repo
- Build command: `npm run build`
- Publish directory: `dist`

**Option 3: GitHub Pages**
```bash
npm run build
# Deploy dist folder to gh-pages branch
```

## 🔒 Security Checklist

Before deploying to production:

- [ ] Change JWT_SECRET to strong random string (min 32 chars)
- [ ] Use environment variables for all secrets
- [ ] Enable HTTPS/SSL
- [ ] Set secure CORS origins
- [ ] Add rate limiting
- [ ] Implement input validation
- [ ] Add helmet.js for security headers
- [ ] Use MongoDB Atlas with IP whitelist
- [ ] Enable MongoDB authentication
- [ ] Add logging and monitoring

## 📊 Database Seeding (Optional)

Create sample data for demo:

```bash
# Create backend/seed.js
node backend/seed.js
```

Sample seed script:

```javascript
const mongoose = require('mongoose');
const User = require('./models/User');
const Listing = require('./models/Listing');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI);

async function seed() {
  // Create sample users
  const fisher = await User.create({
    name: 'Demo Fisher',
    email: 'fisher@demo.com',
    password: 'hashed_password',
    role: 'fisher'
  });

  // Create sample listings
  await Listing.create({
    seller: fisher._id,
    species: 'Tuna',
    quantity: 50,
    price: 800,
    description: 'Fresh sustainable catch'
  });

  console.log('Database seeded!');
  process.exit();
}

seed();
```

## 🎯 Demo Tips

For hackathon presentation:

1. **Prepare Demo Accounts**:
   - Fisher: fisher@demo.com
   - Buyer: buyer@demo.com
   - Official: official@demo.com

2. **Pre-populate Data**:
   - 5-10 fish listings
   - 3-5 garbage reports
   - Sample chat conversations

3. **Test All Features**:
   - Registration/Login
   - Marketplace CRUD
   - Chatbot in all languages
   - Map interactions
   - Dashboard stats

4. **Prepare Talking Points**:
   - UN SDG 14 alignment
   - Glassmorphic UI/UX
   - Multilingual accessibility
   - Gamification system
   - Real-world impact

## 📞 Support

If you encounter issues:

1. Check console logs (browser DevTools + terminal)
2. Verify all dependencies are installed
3. Ensure MongoDB is running
4. Check environment variables
5. Review error messages carefully

## 🎉 You're Ready!

Your OceanLink platform should now be running successfully. Good luck with your hackathon! 🌊

---

**Quick Start Commands**:
```bash
# Terminal 1 - Backend
cd backend && npm install && npm run dev

# Terminal 2 - Frontend
cd frontend && npm install && npm run dev
```

**Access**: http://localhost:3000
