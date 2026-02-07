# 🐳 Docker Deployment Guide for OceanLink

## Quick Start with Docker Compose

### Prerequisites
- Docker installed
- Docker Compose installed

### One-Command Deployment

```bash
# Clone repository
git clone <repo-url>
cd oceanlink

# Set environment variables
cp backend/.env.example backend/.env
# Edit backend/.env with your JWT_SECRET

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

Access:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- MongoDB: localhost:27017

## Individual Container Deployment

### Backend Container

```bash
cd backend

# Build image
docker build -t oceanlink-backend .

# Run container
docker run -d \
  --name oceanlink-backend \
  -p 5000:5000 \
  -e MONGO_URI=mongodb://host.docker.internal:27017/oceanlink \
  -e JWT_SECRET=your_secret_key \
  -e NODE_ENV=production \
  oceanlink-backend
```

### Frontend Container

```bash
cd frontend

# Build image
docker build -t oceanlink-frontend .

# Run container
docker run -d \
  --name oceanlink-frontend \
  -p 3000:80 \
  oceanlink-frontend
```

## Production Deployment

### Using Docker Swarm

```bash
# Initialize swarm
docker swarm init

# Deploy stack
docker stack deploy -c docker-compose.yml oceanlink

# Check services
docker service ls

# Scale services
docker service scale oceanlink_backend=3
```

### Using Kubernetes

Create `k8s-deployment.yaml`:

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: oceanlink-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: oceanlink-backend
  template:
    metadata:
      labels:
        app: oceanlink-backend
    spec:
      containers:
      - name: backend
        image: oceanlink-backend:latest
        ports:
        - containerPort: 5000
        env:
        - name: MONGO_URI
          valueFrom:
            secretKeyRef:
              name: oceanlink-secrets
              key: mongo-uri
```

Deploy:
```bash
kubectl apply -f k8s-deployment.yaml
```

## Troubleshooting

### Container won't start
```bash
# Check logs
docker logs oceanlink-backend

# Inspect container
docker inspect oceanlink-backend
```

### Network issues
```bash
# Check networks
docker network ls

# Inspect network
docker network inspect oceanlink-network
```

### Database connection
```bash
# Access MongoDB container
docker exec -it oceanlink-mongodb mongosh

# Test connection
use oceanlink
db.users.find()
```

## Best Practices

1. **Use .dockerignore**
2. **Multi-stage builds** for smaller images
3. **Health checks** for reliability
4. **Volume mounts** for data persistence
5. **Environment variables** for configuration
6. **Security scanning** with Trivy

```bash
# Scan for vulnerabilities
docker scan oceanlink-backend
```
