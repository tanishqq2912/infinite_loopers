# ⚡ OceanLink Quick Start Guide

Get OceanLink running in 5 minutes!

## 🎯 Prerequisites

- Node.js v16+ installed
- MongoDB running (local or Atlas)
- Terminal/Command Prompt

## 🚀 Installation (3 Steps)

### Step 1: Install Dependencies

```bash
# Install all dependencies at once
npm run install:all
```

Or manually:

```bash
# Backend
cd backend
npm install

# Frontend (in new terminal)
cd frontend
npm install
```

### Step 2: Configure Environment

```bash
# Backend configuration
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
MONGO_URI=mongodb://localhost:27017/oceanlink
JWT_SECRET=change_this_to_random_32_char_string
PORT=5000
NODE_ENV=development
```

### Step 3: Seed Database & Start

```bash
# Seed demo data (from root)
npm run seed

# Start both servers (from root)
npm run dev
```

Or manually:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## 🌐 Access the App

Open browser: **http://localhost:3000**

## 🔑 Demo Accounts

Login with these pre-seeded accounts:

| Role | Email | Password |
|------|-------|----------|
| Fisher | fisher@demo.com | password123 |
| Buyer | buyer@demo.com | password123 |
| Official | official@demo.com | password123 |

## ✅ Quick Test

1. **Login** as fisher@demo.com
2. **Go to Marketplace** → Create a listing
3. **Open Chatbot** → Type "bluefin tuna" (see red warning!)
4. **Visit Garbage Map** → Click map to report garbage
5. **Check Dashboard** → View your stats

## 🎨 Features to Try

- 🤖 **Chatbot**: Test in 4 languages (EN/HI/TA/BN)
- 🐟 **Marketplace**: Hover over cards for animations
- 🗺️ **Map**: Click to pin garbage locations
- 📚 **Knowledge Hub**: Learn about SDG 14
- 🏆 **Gamification**: Earn points and scores

## 🐛 Troubleshooting

### MongoDB Not Running?

```bash
# Windows
net start MongoDB

# Mac
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Port Already in Use?

Change port in `backend/.env`:
```env
PORT=5001
```

### Frontend Can't Connect?

Check `frontend/vite.config.js` proxy settings:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true
  }
}
```

## 📚 Next Steps

- Read [README.md](README.md) for full documentation
- Check [FEATURES.md](FEATURES.md) for complete feature list
- Review [DEMO_SCRIPT.md](DEMO_SCRIPT.md) for presentation tips
- See [DEPLOYMENT.md](DEPLOYMENT.md) for production setup

## 🆘 Need Help?

- Check [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions
- Open an issue on GitHub
- Review console logs for errors

## 🎉 You're Ready!

Start building features or prepare your hackathon demo! 🌊

---

**Quick Commands Reference**:

```bash
npm run install:all    # Install all dependencies
npm run seed           # Seed demo data
npm run dev            # Start both servers
npm run start:backend  # Start backend only
npm run start:frontend # Start frontend only
```
