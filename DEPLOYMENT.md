# 🚀 OceanLink Deployment Guide

Complete guide for deploying OceanLink to production.

## 📋 Pre-Deployment Checklist

### Security
- [ ] Change JWT_SECRET to strong random string (min 32 characters)
- [ ] Use production MongoDB URI (MongoDB Atlas recommended)
- [ ] Enable MongoDB authentication
- [ ] Set NODE_ENV=production
- [ ] Configure CORS for production domain only
- [ ] Enable HTTPS/SSL
- [ ] Add rate limiting
- [ ] Enable helmet.js security headers
- [ ] Review and remove console.log statements
- [ ] Set secure cookie flags

### Performance
- [ ] Build frontend for production
- [ ] Enable gzip compression
- [ ] Configure CDN for static assets
- [ ] Set up database indexes
- [ ] Enable caching headers
- [ ] Optimize images
- [ ] Minify CSS/JS

### Monitoring
- [ ] Set up error tracking (Sentry)
- [ ] Configure logging (Winston)
- [ ] Set up uptime monitoring
- [ ] Configure analytics
- [ ] Set up performance monitoring

---

## 🌐 Deployment Options

### Option 1: Heroku (Easiest)

#### Backend Deployment

```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

# Login to Heroku
heroku login

# Create new app
cd backend
heroku create oceanlink-api

# Add MongoDB addon
heroku addons:create mongolab:sandbox

# Set environment variables
heroku config:set JWT_SECRET=your_super_secret_key_min_32_chars
heroku config:set NODE_ENV=production

# Deploy
git init
git add .
git commit -m "Initial deployment"
git push heroku main

# Open app
heroku open
```

#### Frontend Deployment

```bash
cd frontend

# Build for production
npm run build

# Deploy to Heroku
heroku create oceanlink-frontend
heroku buildpacks:set heroku/nodejs

# Add static buildpack
heroku buildpacks:add https://github.com/heroku/heroku-buildpack-static

# Create static.json
echo '{"root": "dist/"}' > static.json

# Deploy
git init
git add .
git commit -m "Deploy frontend"
git push heroku main
```

---

### Option 2: Vercel (Frontend) + Railway (Backend)

#### Frontend on Vercel

```bash
# Install Vercel CLI
npm install -g vercel

cd frontend

# Build
npm run build

# Deploy
vercel

# Follow prompts:
# - Set up and deploy: Yes
# - Which scope: Your account
# - Link to existing project: No
# - Project name: oceanlink
# - Directory: ./
# - Override settings: No

# Set environment variables in Vercel dashboard
# VITE_API_URL=https://your-backend-url.railway.app/api
```

#### Backend on Railway

1. Go to [railway.app](https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Connect your repository
5. Select backend folder
6. Add environment variables:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `NODE_ENV=production`
   - `PORT=5000`
7. Deploy automatically

---

### Option 3: DigitalOcean Droplet

#### 1. Create Droplet

```bash
# SSH into droplet
ssh root@your_droplet_ip

# Update system
apt update && apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-6.0.list
apt update
apt install -y mongodb-org
systemctl start mongod
systemctl enable mongod

# Install PM2
npm install -g pm2

# Install Nginx
apt install -y nginx
```

#### 2. Deploy Backend

```bash
# Clone repository
cd /var/www
git clone <your-repo-url> oceanlink
cd oceanlink/backend

# Install dependencies
npm install --production

# Create .env file
nano .env
# Add your environment variables

# Start with PM2
pm2 start server.js --name oceanlink-api
pm2 save
pm2 startup
```

#### 3. Configure Nginx

```bash
nano /etc/nginx/sites-available/oceanlink
```

```nginx
server {
    listen 80;
    server_name api.oceanlink.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

server {
    listen 80;
    server_name oceanlink.com www.oceanlink.com;

    root /var/www/oceanlink/frontend/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

```bash
# Enable site
ln -s /etc/nginx/sites-available/oceanlink /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

#### 4. SSL with Let's Encrypt

```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d oceanlink.com -d www.oceanlink.com -d api.oceanlink.com
```

---

### Option 4: AWS (Production-Grade)

#### Backend on EC2

1. **Launch EC2 Instance**
   - AMI: Ubuntu 22.04
   - Instance type: t2.micro (free tier)
   - Security group: Allow ports 22, 80, 443, 5000

2. **Setup Backend**
```bash
ssh -i your-key.pem ubuntu@ec2-ip

# Install Node.js, MongoDB, PM2 (same as DigitalOcean)
# Clone and configure backend
# Start with PM2
```

#### Frontend on S3 + CloudFront

```bash
cd frontend
npm run build

# Install AWS CLI
pip install awscli

# Configure AWS
aws configure

# Create S3 bucket
aws s3 mb s3://oceanlink-frontend

# Upload build
aws s3 sync dist/ s3://oceanlink-frontend --acl public-read

# Enable static website hosting
aws s3 website s3://oceanlink-frontend --index-document index.html

# Create CloudFront distribution (optional, for CDN)
```

#### Database on MongoDB Atlas

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Add database user
4. Whitelist IP addresses
5. Get connection string
6. Update backend .env

---

## 🔧 Environment Variables

### Backend (.env)

```env
# Database
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/oceanlink?retryWrites=true&w=majority

# JWT
JWT_SECRET=your_super_secret_jwt_key_minimum_32_characters_long_random_string

# Server
PORT=5000
NODE_ENV=production

# CORS (optional)
ALLOWED_ORIGINS=https://oceanlink.com,https://www.oceanlink.com

# Rate Limiting (optional)
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend (.env)

```env
VITE_API_URL=https://api.oceanlink.com/api
```

---

## 📊 Monitoring Setup

### 1. Error Tracking with Sentry

```bash
# Install Sentry
npm install @sentry/node @sentry/react

# Backend (server.js)
const Sentry = require("@sentry/node");

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: process.env.NODE_ENV,
});

app.use(Sentry.Handlers.errorHandler());

# Frontend (main.jsx)
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: import.meta.env.MODE,
});
```

### 2. Logging with Winston

```bash
npm install winston

# backend/utils/logger.js
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' }),
  ],
});

module.exports = logger;
```

### 3. Uptime Monitoring

- [UptimeRobot](https://uptimerobot.com) - Free
- [Pingdom](https://www.pingdom.com)
- [StatusCake](https://www.statuscake.com)

---

## 🔒 Security Hardening

### 1. Add Helmet.js

```bash
npm install helmet

# server.js
const helmet = require('helmet');
app.use(helmet());
```

### 2. Rate Limiting

```bash
npm install express-rate-limit

# server.js
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use('/api/', limiter);
```

### 3. CORS Configuration

```javascript
// server.js
const cors = require('cors');

const corsOptions = {
  origin: process.env.ALLOWED_ORIGINS?.split(',') || '*',
  credentials: true,
};

app.use(cors(corsOptions));
```

---

## 🧪 Testing Production Build

### Backend

```bash
cd backend
NODE_ENV=production node server.js
```

### Frontend

```bash
cd frontend
npm run build
npm run preview
```

---

## 📈 Performance Optimization

### 1. Enable Compression

```bash
npm install compression

# server.js
const compression = require('compression');
app.use(compression());
```

### 2. Database Indexing

```javascript
// Ensure indexes are created
GarbageReportSchema.index({ location: '2dsphere' });
UserSchema.index({ email: 1 });
ListingSchema.index({ status: 1, createdAt: -1 });
```

### 3. Caching

```bash
npm install redis

# Implement Redis caching for frequently accessed data
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy OceanLink

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: |
        cd backend && npm install
        cd ../frontend && npm install
    
    - name: Run tests
      run: |
        cd backend && npm test
        cd ../frontend && npm test
    
    - name: Build frontend
      run: cd frontend && npm run build
    
    - name: Deploy to production
      run: |
        # Add your deployment commands here
```

---

## 📞 Post-Deployment

### 1. Verify Deployment

- [ ] Frontend loads correctly
- [ ] API endpoints respond
- [ ] Database connection works
- [ ] Authentication works
- [ ] Map loads properly
- [ ] Chatbot responds
- [ ] All features functional

### 2. Set Up Monitoring

- [ ] Error tracking active
- [ ] Uptime monitoring configured
- [ ] Performance monitoring enabled
- [ ] Logs being collected

### 3. Documentation

- [ ] Update README with production URLs
- [ ] Document deployment process
- [ ] Create runbook for common issues
- [ ] Set up on-call rotation (if team)

---

## 🆘 Troubleshooting

### Common Issues

**MongoDB Connection Failed**
```bash
# Check MongoDB Atlas IP whitelist
# Verify connection string
# Check network access settings
```

**CORS Errors**
```javascript
// Update CORS configuration
app.use(cors({
  origin: 'https://your-frontend-domain.com',
  credentials: true
}));
```

**Build Failures**
```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📚 Additional Resources

- [Heroku Node.js Guide](https://devcenter.heroku.com/articles/deploying-nodejs)
- [Vercel Documentation](https://vercel.com/docs)
- [Railway Documentation](https://docs.railway.app)
- [DigitalOcean Tutorials](https://www.digitalocean.com/community/tutorials)
- [AWS EC2 Guide](https://docs.aws.amazon.com/ec2/)
- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com)

---

**Need Help?** Open an issue on GitHub or contact the team.

**Happy Deploying!** 🚀🌊
