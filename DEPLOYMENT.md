# TCS Digital Portal - Deployment Guide

## 🚀 Production Deployment Guide

This guide covers deploying the TCS Digital Portal to production environments.

---

## 📋 Pre-Deployment Checklist

- [ ] Backend code tested and reviewed
- [ ] Frontend build tested
- [ ] Environment variables configured
- [ ] Database setup (if applicable)
- [ ] AI/GenAI API keys obtained
- [ ] SSL certificates ready
- [ ] Monitoring and logging configured
- [ ] Backup strategy defined
- [ ] Security review completed

---

## 🖥️ Deployment Options

### Option 1: Cloud Deployment (Recommended)

#### **AWS Deployment**

##### Frontend (S3 + CloudFront)

```bash
# Build frontend
cd frontend
npm run build

# Deploy to S3
aws s3 sync dist/ s3://tcs-digital-portal --delete

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
```

##### Backend (EC2 or ECS)

**EC2 Deployment:**

```bash
# SSH into EC2 instance
ssh -i your-key.pem ec2-user@your-instance

# Clone repository
git clone https://github.com/tcs/digital-portal.git
cd digital-portal/backend

# Setup Python environment
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Configure environment
cp .env.example .env
nano .env  # Edit with production values

# Install and configure nginx
sudo yum install nginx
sudo nano /etc/nginx/conf.d/tcs-portal.conf
```

**Nginx Configuration:**

```nginx
server {
    listen 80;
    server_name api.tcs-portal.com;

    location / {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    location /ws/ {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}
```

**Systemd Service:**

```bash
# Create service file
sudo nano /etc/systemd/system/tcs-portal.service
```

```ini
[Unit]
Description=TCS Digital Portal API
After=network.target

[Service]
Type=simple
User=ec2-user
WorkingDirectory=/home/ec2-user/digital-portal/backend
Environment="PATH=/home/ec2-user/digital-portal/backend/venv/bin"
ExecStart=/home/ec2-user/digital-portal/backend/venv/bin/gunicorn main:app --workers 4 --worker-class uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
# Start service
sudo systemctl daemon-reload
sudo systemctl start tcs-portal
sudo systemctl enable tcs-portal
```

#### **Azure Deployment**

##### Frontend (Azure Static Web Apps)

```bash
# Install Azure CLI
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash

# Login
az login

# Create Static Web App
az staticwebapp create \
  --name tcs-digital-portal \
  --resource-group tcs-resources \
  --source dist \
  --location "East US" \
  --branch main
```

##### Backend (Azure App Service)

```bash
# Create App Service
az webapp up \
  --name tcs-portal-api \
  --runtime "PYTHON:3.10" \
  --sku B1 \
  --location "East US"

# Configure environment variables
az webapp config appsettings set \
  --name tcs-portal-api \
  --settings OPENAI_API_KEY="your-key"
```

#### **GCP Deployment**

##### Frontend (Firebase Hosting)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Initialize Firebase
firebase init hosting

# Deploy
npm run build
firebase deploy --only hosting
```

##### Backend (Cloud Run)

```bash
# Build container
gcloud builds submit --tag gcr.io/PROJECT_ID/tcs-portal-api

# Deploy to Cloud Run
gcloud run deploy tcs-portal-api \
  --image gcr.io/PROJECT_ID/tcs-portal-api \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

---

### Option 2: Docker Deployment

#### Create Dockerfiles

**Backend Dockerfile:**

```dockerfile
FROM python:3.10-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application
COPY . .

# Expose port
EXPOSE 8000

# Run application
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**Frontend Dockerfile:**

```dockerfile
FROM node:18-alpine as build

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**Docker Compose:**

```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - ENVIRONMENT=production
      - OPENAI_API_KEY=${OPENAI_API_KEY}
    restart: unless-stopped

  frontend:
    build: ./frontend
    ports:
      - "80:80"
    depends_on:
      - backend
    restart: unless-stopped

  # Optional: Redis for caching
  redis:
    image: redis:alpine
    ports:
      - "6379:6379"
    restart: unless-stopped
```

**Deploy with Docker Compose:**

```bash
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

---

### Option 3: Kubernetes Deployment

#### Kubernetes Manifests

**Backend Deployment:**

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: tcs-portal-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: tcs-portal-backend
  template:
    metadata:
      labels:
        app: tcs-portal-backend
    spec:
      containers:
      - name: backend
        image: tcs-portal-api:latest
        ports:
        - containerPort: 8000
        env:
        - name: ENVIRONMENT
          value: "production"
        - name: OPENAI_API_KEY
          valueFrom:
            secretKeyRef:
              name: tcs-secrets
              key: openai-key
---
apiVersion: v1
kind: Service
metadata:
  name: tcs-portal-backend-service
spec:
  selector:
    app: tcs-portal-backend
  ports:
  - protocol: TCP
    port: 80
    targetPort: 8000
  type: LoadBalancer
```

**Deploy:**

```bash
kubectl apply -f k8s/backend-deployment.yaml
kubectl apply -f k8s/frontend-deployment.yaml
kubectl get services
```

---

## 🔐 Security Configuration

### SSL/TLS Setup

**Let's Encrypt with Certbot:**

```bash
# Install certbot
sudo yum install certbot python3-certbot-nginx

# Obtain certificate
sudo certbot --nginx -d api.tcs-portal.com

# Auto-renewal
sudo certbot renew --dry-run
```

### Environment Variables (Production)

```bash
# Backend .env (production)
ENVIRONMENT=production
DEBUG=false
SECRET_KEY=your-super-secret-production-key
OPENAI_API_KEY=sk-prod-your-real-key
DATABASE_URL=postgresql://user:pass@host:5432/db
REDIS_URL=redis://redis:6379/0
CORS_ORIGINS=["https://tcs-portal.com"]
RATE_LIMIT_PER_MINUTE=100
LOG_LEVEL=INFO
```

---

## 📊 Monitoring & Logging

### Application Monitoring

**CloudWatch (AWS):**

```bash
# Install CloudWatch agent
wget https://s3.amazonaws.com/amazoncloudwatch-agent/amazon_linux/amd64/latest/amazon-cloudwatch-agent.rpm
sudo rpm -U ./amazon-cloudwatch-agent.rpm
```

**Application Insights (Azure):**

```python
# Add to backend
from applicationinsights import TelemetryClient
tc = TelemetryClient('your-instrumentation-key')
```

### Logging Configuration

```python
# backend/logging_config.py
import logging
import structlog

structlog.configure(
    processors=[
        structlog.stdlib.filter_by_level,
        structlog.stdlib.add_logger_name,
        structlog.stdlib.add_log_level,
        structlog.processors.TimeStamper(fmt="iso"),
        structlog.processors.JSONRenderer()
    ],
    context_class=dict,
    logger_factory=structlog.stdlib.LoggerFactory(),
)
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions Example

```yaml
# .github/workflows/deploy.yml
name: Deploy TCS Portal

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2

      - name: Deploy to AWS
        run: |
          # Your deployment script

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2

      - name: Build and Deploy
        run: |
          npm install
          npm run build
          aws s3 sync dist/ s3://bucket
```

---

## 🔧 Performance Optimization

### Backend

1. **Gunicorn Workers**: 2-4x CPU cores
2. **Caching**: Use Redis for session/response caching
3. **Database Connection Pooling**: Configure SQLAlchemy pool
4. **CDN**: Use CloudFront/Cloudflare for static assets

### Frontend

1. **Code Splitting**: Already configured in Vite
2. **Lazy Loading**: Implement for heavy components
3. **CDN**: Serve from CloudFront/CloudFlare
4. **Compression**: Enable gzip/brotli

---

## 🆘 Troubleshooting

### Common Issues

**Issue**: CORS errors
```bash
# Solution: Update CORS_ORIGINS in backend/.env
CORS_ORIGINS=["https://your-domain.com"]
```

**Issue**: WebSocket connection failed
```bash
# Solution: Configure nginx for WebSocket
location /ws/ {
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
}
```

**Issue**: High memory usage
```bash
# Solution: Limit gunicorn workers
gunicorn main:app --workers 2 --max-requests 1000
```

---

## 📞 Support

For deployment support:
- **DevOps Team**: devops@tcs.com
- **Infrastructure**: infra-support@tcs.com
- **Emergency**: emergency-deploy@tcs.com

---

**Document Version**: 1.0
**Last Updated**: January 2025
**Maintained by**: TCS Digital Transformation Team
