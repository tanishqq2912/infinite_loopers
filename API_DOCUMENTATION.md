# 📡 OceanLink API Documentation

## Base URL
```
Development: http://localhost:5000/api
Production: https://api.oceanlink.com/api
```

## Authentication
All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

## 🔐 Authentication Endpoints

### Register User
```http
POST /auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "fisher" // or "buyer" or "official"
}
```

**Response:** `201 Created`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Login
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:** `200 OK`
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## 🐟 Listings Endpoints

### Get All Listings
```http
GET /listings
```

**Response:** `200 OK`
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "seller": {
      "_id": "507f191e810c19729de860ea",
      "name": "Fisher John",
      "sustainabilityScore": 85
    },
    "species": "Tuna",
    "quantity": 50,
    "price": 800,
    "description": "Fresh yellowfin tuna",
    "status": "available",
    "createdAt": "2026-02-07T10:00:00.000Z"
  }
]
```

### Get My Listings
```http
GET /listings/my-listings
```
**Auth Required:** Yes

**Response:** `200 OK` (same format as above)

### Create Listing
```http
POST /listings
```
**Auth Required:** Yes (Fisher only)

**Request Body:**
```json
{
  "species": "Tuna",
  "quantity": 50,
  "price": 800,
  "description": "Fresh yellowfin tuna"
}
```

**Response:** `201 Created`
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "seller": "507f191e810c19729de860ea",
  "species": "Tuna",
  "quantity": 50,
  "price": 800,
  "description": "Fresh yellowfin tuna",
  "status": "available",
  "createdAt": "2026-02-07T10:00:00.000Z"
}
```

### Purchase Listing
```http
POST /listings/:id/purchase
```
**Auth Required:** Yes

**Response:** `200 OK`
```json
{
  "message": "Purchase successful",
  "listing": { /* listing object */ }
}
```

---

## 🗺️ Garbage Reports Endpoints

### Get All Reports
```http
GET /garbage-reports
```

**Response:** `200 OK`
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "reportedBy": {
      "_id": "507f191e810c19729de860ea",
      "name": "John Doe"
    },
    "location": {
      "type": "Point",
      "coordinates": [72.8777, 19.0760],
      "address": "Juhu Beach, Mumbai"
    },
    "description": "Plastic bottles and bags",
    "severity": "high",
    "status": "pending",
    "createdAt": "2026-02-07T10:00:00.000Z"
  }
]
```

### Get My Reports
```http
GET /garbage-reports/my-reports
```
**Auth Required:** Yes

**Response:** `200 OK` (same format as above)

### Create Report
```http
POST /garbage-reports
```
**Auth Required:** Yes

**Request Body:**
```json
{
  "location": {
    "type": "Point",
    "coordinates": [72.8777, 19.0760],
    "address": "Juhu Beach, Mumbai"
  },
  "description": "Plastic bottles and bags near shore",
  "severity": "high"
}
```

**Response:** `201 Created`
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "reportedBy": "507f191e810c19729de860ea",
  "location": { /* location object */ },
  "description": "Plastic bottles and bags near shore",
  "severity": "high",
  "status": "pending",
  "createdAt": "2026-02-07T10:00:00.000Z"
}
```

### Mark as Cleaned
```http
PATCH /garbage-reports/:id/clean
```
**Auth Required:** Yes (Official only)

**Response:** `200 OK`
```json
{
  "message": "Report marked as cleaned",
  "report": { /* updated report object */ }
}
```

---

## 📊 Dashboard Endpoints

### Get User Statistics
```http
GET /dashboard/stats
```
**Auth Required:** Yes

**Response:** `200 OK`
```json
{
  "sustainabilityScore": 85,
  "points": 420,
  "completedActions": 15,
  "totalListings": 8,
  "totalReports": 5,
  "cleanedReports": 3
}
```

---

## 🤖 Chatbot Endpoints

### Query Chatbot
```http
POST /chatbot/query
```

**Request Body:**
```json
{
  "message": "What are the current fish prices?",
  "language": "en" // or "hi", "ta", "bn"
}
```

**Response:** `200 OK`
```json
{
  "response": "Current market prices: Tuna ₹800/kg, Salmon ₹1200/kg..."
}
```

---

## 🏥 Health Check Endpoints

### Basic Health Check
```http
GET /health
```

**Response:** `200 OK`
```json
{
  "uptime": 12345.67,
  "message": "OK",
  "timestamp": 1707303600000,
  "environment": "production",
  "database": "connected"
}
```

### Detailed Status
```http
GET /health/status
```

**Response:** `200 OK`
```json
{
  "server": {
    "uptime": 12345.67,
    "memory": {
      "rss": 52428800,
      "heapTotal": 20971520,
      "heapUsed": 15728640
    },
    "pid": 1234,
    "version": "v18.17.0"
  },
  "database": {
    "status": "connected",
    "host": "cluster0.mongodb.net",
    "name": "oceanlink"
  },
  "timestamp": "2026-02-07T10:00:00.000Z"
}
```

---

## ⚠️ Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "No token, authorization denied"
}
```

### 403 Forbidden
```json
{
  "success": false,
  "message": "Only fishers can create listings"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found"
}
```

### 429 Too Many Requests
```json
{
  "success": false,
  "message": "Too many requests from this IP, please try again later"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Server Error",
  "stack": "..." // Only in development
}
```

---

## 🔒 Rate Limiting

- **General API**: 100 requests per 15 minutes
- **Auth endpoints**: 5 requests per 15 minutes
- **Chatbot**: 20 requests per minute

---

## 📝 Notes

- All timestamps are in ISO 8601 format
- Coordinates are in [longitude, latitude] format
- JWT tokens expire after 7 days
- All responses include appropriate HTTP status codes
- CORS is enabled for configured origins

---

## 🧪 Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123","role":"buyer"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get Listings (with auth)
```bash
curl http://localhost:5000/api/listings \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

*Last Updated: February 7, 2026*
*API Version: 1.0.0*
