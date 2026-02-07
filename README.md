# 🌊 OceanLink - UN SDG 14 Marine Conservation Platform

A hackathon-ready full-stack web application dedicated to **UN Sustainable Development Goal 14: Life Below Water**. OceanLink connects fishers, buyers, and government/NGO officials in a sustainable ecosystem featuring an immersive Deep Sea glassmorphic UI.

## ✨ Features

### 🎨 Immersive Deep Sea UI/UX
- **Glassmorphic Design**: Semi-transparent, blurred layers with midnight blue and bioluminescent cyan palette
- **Animated Bubbles**: Floating bubble background for underwater atmosphere
- **Smooth Transitions**: CSS-based animations and hover effects
- **Responsive Design**: Mobile-first approach with Tailwind CSS

### 🤖 Multilingual AI Chatbot
- Supports **4 languages**: English, Hindi, Tamil, Bengali
- Real-time fish market data (prices, demand)
- Sustainable fishing practice recommendations
- **Endangered Species Detection**: Pulsing red bioluminescent warning for protected species

### 🐟 P2P Marketplace
- Fishers list legal catches with species, quantity, and pricing
- Buyers browse and purchase sustainable fish
- Hover-to-expand cards with smooth animations
- Rating system based on sustainability scores

### 🗺️ Geospatial Garbage Map
- Dark-mode neon-accented interactive map (Leaflet.js)
- Pin sea-garbage locations with severity levels
- Real-time sync with official dashboard
- Visual alerts when reports are marked "Cleaned"
- Points awarded to reporters for gamification

### 👥 Role-Based Access Control
- **Fishers**: Create listings, view marketplace
- **Buyers/Common Users**: Purchase fish, report garbage
- **Government/NGO Officials**: Mark garbage as cleaned, award points

### 📚 SDG-14 Knowledge Hub
- Marine conservation guidelines
- Endangered species list with warnings
- Best practices for sustainable fishing
- Educational content on ocean protection

## 🏗️ Project Structure

```
oceanlink/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ChatBot.jsx
│   │   │   └── BubbleBackground.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Marketplace.jsx
│   │   │   ├── GarbageMap.jsx
│   │   │   └── KnowledgeHub.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Listing.js
│   │   └── GarbageReport.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── listings.js
│   │   ├── garbageReports.js
│   │   ├── dashboard.js
│   │   └── chatbot.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```env
MONGO_URI=mongodb://localhost:27017/oceanlink
JWT_SECRET=your_super_secret_jwt_key_change_this
PORT=5000
NODE_ENV=development
```

Start backend server:
```bash
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`
Backend API runs on `http://localhost:5000`

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Listings (Marketplace)
- `GET /api/listings` - Get all available listings
- `GET /api/listings/my-listings` - Get user's listings (auth)
- `POST /api/listings` - Create new listing (fisher only)
- `POST /api/listings/:id/purchase` - Purchase listing (auth)

### Garbage Reports
- `GET /api/garbage-reports` - Get all reports
- `GET /api/garbage-reports/my-reports` - Get user's reports (auth)
- `POST /api/garbage-reports` - Create new report (auth)
- `PATCH /api/garbage-reports/:id/clean` - Mark as cleaned (official only)

### Dashboard
- `GET /api/dashboard/stats` - Get user statistics (auth)

### Chatbot
- `POST /api/chatbot/query` - Query chatbot with language support

## 🎨 Design System

### Colors
- **Deep Blue**: `#0a1628` - Primary background
- **Ocean Dark**: `#0d1b2a` - Secondary background
- **Ocean Mid**: `#1b263b` - Card backgrounds
- **Cyan Glow**: `#00d9ff` - Primary accent
- **Cyan Light**: `#7df9ff` - Text highlights
- **Bio Cyan**: `#00ffff` - Bioluminescent effects
- **Warning Red**: `#ff006e` - Endangered species alerts

### Glassmorphism Classes
- `.glass` - Semi-transparent with blur
- `.glass-strong` - More opaque variant
- `.bio-glow` - Cyan bioluminescent glow
- `.bio-glow-red` - Red pulsing warning glow

## 🌐 Multilingual Support

Chatbot supports:
- **English** (en)
- **Hindi** (hi) - हिंदी
- **Tamil** (ta) - தமிழ்
- **Bengali** (bn) - বাংলা

## 🐠 Endangered Species Detection

The chatbot monitors for these protected species:
- Bluefin Tuna
- Vaquita
- Whale Shark
- Hammerhead Shark
- Sawfish
- Sturgeon
- European Eel
- Napoleon Wrasse
- And more...

When detected, triggers pulsing red bioluminescent warning.

## 🏆 Gamification

- **Sustainability Score**: Earned through sustainable practices
- **Points System**: Awarded for reporting and cleaning garbage
- **Leaderboards**: Track top contributors (future enhancement)

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Centralized error handling
- Input validation

## 📱 Responsive Design

- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interactions
- Adaptive layouts

## 🛠️ Technologies Used

### Frontend
- React 18
- React Router v6
- Tailwind CSS
- Leaflet.js (maps)
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT
- bcryptjs
- CORS

## 🌟 Future Enhancements

- Real-time notifications (Socket.io)
- Advanced analytics dashboard
- Mobile app (React Native)
- Blockchain for catch verification
- AI-powered species identification
- Integration with weather APIs
- Community forums
- Reward redemption system

## 📄 License

MIT License - Feel free to use for hackathons and educational purposes

## 🤝 Contributing

Contributions welcome! Please follow standard Git workflow.

## 📧 Contact

Built for UN SDG 14 hackathon - Life Below Water 🌊

---

**Made with 💙 for our oceans**
