# Deployment Guide

## Quick Start Commands

### Install root dependencies
```bash
npm install
```

### Run both frontend and backend concurrently
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

## Environment Setup

### Backend (.env file)
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here_make_it_long_and_secure
```

### Frontend (Vite automatically loads from .env)
```env
VITE_API_URL=http://localhost:5000
```

## Production Deployment

### Backend (Node.js hosting)
1. Deploy to Heroku, Railway, or DigitalOcean
2. Set environment variables
3. Connect to MongoDB Atlas for production database

### Frontend (Static hosting)
1. Run `npm run build` in website directory
2. Deploy `dist` folder to Netlify, Vercel, or GitHub Pages
3. Update API URLs to production backend

## Database Setup

### Local MongoDB
```bash
# Install MongoDB locally
# Start MongoDB service
mongod

# Create database (automatic on first connection)
```

### MongoDB Atlas (Cloud)
1. Create account at mongodb.com
2. Create cluster
3. Get connection string
4. Update MONGO_URI in .env