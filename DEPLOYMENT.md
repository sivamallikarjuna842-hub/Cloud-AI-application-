# CloudAI - Deployment Guide

Complete guide for deploying CloudAI to production.

## Pre-Deployment Checklist

- [ ] All tests passing
- [ ] No console errors or warnings
- [ ] Environment variables configured
- [ ] API endpoints updated for production
- [ ] Analytics tracking configured
- [ ] Error logging setup (Sentry, etc.)
- [ ] Security headers configured
- [ ] SSL certificate obtained
- [ ] Database backups setup
- [ ] Monitoring and alerting configured

---

## Deployment Platforms

### 1. Vercel (Recommended)

**Pros:**
- Zero-config deployment
- Automatic HTTPS
- Global CDN
- Serverless functions
- Built-in analytics

**Steps:**

1. **Install Vercel CLI:**
```bash
npm install -g vercel
```

2. **Login to Vercel:**
```bash
vercel login
```

3. **Deploy:**
```bash
vercel
```

4. **Configure Environment Variables:**
```bash
vercel env add VITE_API_URL
vercel env add VITE_SOCKET_URL
```

5. **View Deployment:**
```bash
vercel ls
```

**Configuration (vercel.json):**
```json
{
  "buildCommand": "npm run build",
  "framework": "vite",
  "outputDirectory": "dist"
}
```

---

### 2. Netlify

**Pros:**
- Easy Git integration
- Automatic deployments
- Built-in CI/CD
- Split testing
- Form handling

**Steps:**

1. **Install Netlify CLI:**
```bash
npm install -g netlify-cli
```

2. **Login:**
```bash
netlify login
```

3. **Deploy:**
```bash
netlify deploy --prod
```

**Configuration (netlify.toml):**
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[env]
  VITE_API_URL = "https://api.yourdomain.com"
  VITE_SOCKET_URL = "https://socket.yourdomain.com"
```

---

### 3. AWS

**Architecture:**
```
CloudFront (CDN)
    ↓
S3 Bucket (Static Files)
    ↓
Lambda@Edge (Edge Caching)
```

**Steps:**

1. **Build Application:**
```bash
npm run build
```

2. **Create S3 Bucket:**
```bash
aws s3 mb s3://cloudai-app
aws s3 sync dist/ s3://cloudai-app
```

3. **Create CloudFront Distribution:**
```bash
# Use AWS Console or CLI
aws cloudfront create-distribution \
  --origin-domain-name cloudai-app.s3.amazonaws.com
```

4. **Setup SSL:**
```bash
# Use AWS Certificate Manager
aws acm request-certificate \
  --domain-name yourdomain.com
```

---

### 4. Docker Deployment

**Dockerfile:**
```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

**docker-compose.yml:**
```yaml
version: '3.8'
services:
  cloudai:
    build: .
    ports:
      - "3000:3000"
    environment:
      - VITE_API_URL=http://localhost:3000
      - VITE_SOCKET_URL=http://localhost:3000
    volumes:
      - ./dist:/app/dist
```

**Build and Run:**
```bash
docker build -t cloudai:latest .
docker run -p 3000:3000 cloudai:latest
```

---

### 5. GitHub Pages

**Setup:**

1. **Create GitHub Pages branch:**
```bash
git checkout --orphan gh-pages
git reset --hard
git commit --allow-empty -m "Init"
git push origin gh-pages
```

2. **Update vite.config.ts:**
```typescript
export default {
  base: '/repo-name/',
  // ... rest of config
}
```

3. **Deploy Script (package.json):**
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

4. **Deploy:**
```bash
npm run deploy
```

---

### 6. Google Cloud Platform

**Setup:**

1. **Create Cloud Storage bucket:**
```bash
gsutil mb gs://cloudai-app
```

2. **Upload files:**
```bash
gsutil -m cp -r dist/* gs://cloudai-app
```

3. **Setup Cloud CDN:**
```bash
gcloud compute backend-buckets create cloudai-cdn \
  --gcs-bucket-name cloudai-app
```

---

### 7. Azure Static Web Apps

**Deploy via CLI:**
```bash
npm install -g @azure/static-web-apps-cli
swa deploy --env production
```

---

## Environment Variables

### Production (.env.production)

```env
# API Configuration
VITE_API_URL=https://api.yourdomain.com
VITE_SOCKET_URL=https://socket.yourdomain.com
VITE_API_TIMEOUT=30000

# AI Configuration
VITE_AI_API_KEY=sk-...
VITE_AI_MODEL=gpt-4

# Analytics
VITE_ANALYTICS_ID=G-...

# Sentry Error Tracking
VITE_SENTRY_DSN=https://...

# Environment
VITE_ENV=production
```

### Development (.env.development)

```env
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3000
VITE_AI_API_KEY=sk-...
VITE_ENV=development
```

---

## Build Optimization

### Production Build

```bash
npm run build
```

**Optimizations Applied:**
- Tree shaking
- Code minification
- Asset compression
- Source map generation
- Module bundling
- Lazy code splitting

### Build Analysis

```bash
npm install -g vite-plugin-visualization
# Then run: npm run build -- --analyze
```

### Bundle Size

Current: 703 KB (206 KB gzipped)

**Optimization Tips:**
1. Lazy load heavy components
2. Use dynamic imports
3. Tree shake unused code
4. Compress images
5. Use CDN for assets

---

## Security Configuration

### Content Security Policy

```html
<!-- index.html -->
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline'; 
               style-src 'self' 'unsafe-inline'; 
               img-src 'self' data: https:; 
               font-src 'self'; 
               connect-src 'self' https:;">
```

### Security Headers (Nginx)

```nginx
server {
  # Security Headers
  add_header X-Frame-Options "SAMEORIGIN" always;
  add_header X-Content-Type-Options "nosniff" always;
  add_header X-XSS-Protection "1; mode=block" always;
  add_header Referrer-Policy "no-referrer-when-downgrade" always;
  add_header Permissions-Policy "geolocation=(), microphone=(), camera=()" always;
  
  # GZIP Compression
  gzip on;
  gzip_types text/plain text/css text/javascript application/javascript;
  gzip_min_length 1000;
  
  # Caching
  location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
  }
  
  # SPA Routing
  location / {
    try_files $uri /index.html;
  }
}
```

---

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Install Dependencies
      run: npm ci
    
    - name: Run Tests
      run: npm run test
    
    - name: Build
      run: npm run build
    
    - name: Deploy to Vercel
      uses: vercel/action@master
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
        vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

### GitLab CI

Create `.gitlab-ci.yml`:

```yaml
stages:
  - build
  - test
  - deploy

variables:
  NODE_VERSION: "18"

build:
  stage: build
  image: node:18-alpine
  script:
    - npm ci
    - npm run build
  artifacts:
    paths:
      - dist/

test:
  stage: test
  image: node:18-alpine
  script:
    - npm ci
    - npm run test

deploy:production:
  stage: deploy
  image: node:18-alpine
  script:
    - npm install -g vercel
    - vercel --prod --token $VERCEL_TOKEN
  only:
    - main
```

---

## Monitoring & Analytics

### Error Tracking (Sentry)

```typescript
// main.tsx
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN,
  environment: import.meta.env.VITE_ENV,
  tracesSampleRate: 1.0,
});
```

### Performance Monitoring

```typescript
// main.tsx
import { initializePerformanceMonitoring } from '@/lib/monitoring';

initializePerformanceMonitoring();

// In your components
const { measurePageLoad, measureApiCall } = usePerformanceMonitoring();
```

### Analytics (Google Analytics)

```typescript
// main.tsx
import GoogleAnalytics from '@/lib/google-analytics';

GoogleAnalytics.init(import.meta.env.VITE_GA_ID);
```

---

## Rollback Procedure

### Vercel Rollback

```bash
vercel rollback
```

### Manual Rollback

1. Deploy previous build:
```bash
git checkout <previous-commit>
npm run build
vercel deploy --prod
```

2. Update DNS if needed
3. Monitor logs
4. Verify functionality

---

## Performance Testing

### Lighthouse

```bash
npm install -g lighthouse
lighthouse https://yourdomain.com --view
```

**Target Scores:**
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 90
- SEO: > 90

### Load Testing

```bash
npm install -g artillery
artillery quick --count 100 --num 10 https://yourdomain.com
```

---

## Scaling Considerations

### As Traffic Grows

1. **Enable CDN Caching**
   - CloudFlare
   - Akamai
   - AWS CloudFront

2. **Use Image Optimization**
   - WebP format
   - Responsive images
   - Image CDN (Cloudinary, ImageKit)

3. **Implement Code Splitting**
   - Route-based splitting
   - Component-based splitting
   - Dynamic imports

4. **Setup Database Replication**
   - Read replicas
   - Write cluster
   - Automatic failover

5. **Use Message Queues**
   - Redis Streams
   - RabbitMQ
   - AWS SQS

---

## Cost Optimization

### Strategies

1. **Use Spot Instances**
   - AWS Spot
   - GCP Preemptible
   - 70% cheaper

2. **Reserved Capacity**
   - 1-year commitment: 25% off
   - 3-year commitment: 40% off

3. **Right-Sizing**
   - Monitor resource usage
   - Scale down unused resources
   - Use auto-scaling

4. **Caching**
   - Reduce API calls
   - Browser caching
   - CDN caching

---

## Disaster Recovery

### Backup Strategy

```bash
# Daily backups
0 2 * * * /scripts/backup.sh

# Weekly to offsite
0 3 * * 0 /scripts/offsite-backup.sh

# Monthly archive
0 4 1 * * /scripts/archive.sh
```

### Recovery Plan

1. **Assess**: Identify issue
2. **Backup**: Protect current data
3. **Restore**: From latest backup
4. **Test**: Verify integrity
5. **Switch**: Route to recovered
6. **Monitor**: Watch for issues

---

## Post-Deployment

### Verification

- [ ] Test all features
- [ ] Check analytics
- [ ] Monitor error logs
- [ ] Test mobile
- [ ] Test different browsers
- [ ] Check performance
- [ ] Verify API connectivity

### Monitoring

- [ ] Set up alerts
- [ ] Monitor error rate
- [ ] Track performance
- [ ] Watch user engagement
- [ ] Monitor uptime

### Documentation

- [ ] Update runbook
- [ ] Document incidents
- [ ] Create playbooks
- [ ] Update status page

---

## Troubleshooting

### Build Fails

```bash
rm -rf node_modules dist
npm ci
npm run build
```

### Deployment Timeout

- Increase timeout setting
- Optimize build process
- Use faster deployment method

### API Errors

- Check environment variables
- Verify API endpoints
- Check CORS headers
- Validate API keys

### Performance Issues

- Enable caching
- Use CDN
- Optimize images
- Code splitting

---

## Support

For deployment issues:
1. Check logs
2. Verify environment variables
3. Test locally
4. Review documentation
5. Contact platform support

---

**Deployment Guide Complete** ✅
