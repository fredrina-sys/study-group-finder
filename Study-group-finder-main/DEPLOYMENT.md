# 🚀 Deployment Guide - Study Group Finder

## 📦 Deployment Options

Your app is ready to deploy! Here are the best options:

---

## Option 1: Frontend (Netlify) + Backend (Render/Railway)

### Frontend Deployment to Netlify

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit - Study Group Finder"
git remote add origin <your-github-repo-url>
git push -u origin main
```

2. **Deploy on Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository
   - **Build settings:**
     - Build command: `npm run build`
     - Publish directory: `dist`
   - **Environment variables:**
     ```
     VITE_API_URL=https://your-backend-url.com/api
     ```
   - Click "Deploy"

### Backend Deployment to Render

1. **Create `render.yaml` in backend folder:**
```yaml
services:
  - type: web
    name: study-group-finder-api
    runtime: node
    buildCommand: npm install
    startCommand: npm start
    envVars:
      - key: MONGODB_URI
        sync: false
      - key: CLIENT_URL
        value: https://your-netlify-url.netlify.app
```

2. **Deploy on Render:**
   - Go to [render.com](https://render.com)
   - Create new "Web Service"
   - Connect your GitHub repo
   - Select `backend` folder
   - Add environment variables:
     - `MONGODB_URI`: Your MongoDB Atlas connection string
     - `CLIENT_URL`: Your Netlify URL
     - `JWT_SECRET`: Random secure string
     - `SESSION_SECRET`: Random secure string
   - Click "Create Web Service"

---

## Option 2: Full Stack on Railway

1. **Deploy to Railway:**
   - Go to [railway.app](https://railway.app)
   - Create new project from GitHub
   - Railway will detect both frontend and backend
   - Add MongoDB database from Railway
   - Configure environment variables
   - Deploy!

---

## Option 3: Vercel (Frontend) + MongoDB Atlas (Database)

1. **Deploy Frontend to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import GitHub repository
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
   - Add environment variable: `VITE_API_URL`

2. **Deploy Backend to Vercel** (as serverless functions):
   - Create `vercel.json` in backend
   - Or use separate backend hosting (Render/Railway)

---

## 🗄️ Database Setup (MongoDB Atlas)

1. **Create MongoDB Atlas Account:**
   - Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Create free cluster

2. **Get Connection String:**
   - Click "Connect" → "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password

3. **Whitelist IP Addresses:**
   - Go to Network Access
   - Add IP: `0.0.0.0/0` (allow all) for production

4. **Create Database User:**
   - Go to Database Access
   - Add new user with password

---

## 🔐 Environment Variables

### Frontend (.env)
```env
VITE_API_URL=https://your-backend-api.com/api
```

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/study-group-finder
JWT_SECRET=your_super_secret_jwt_key_change_this
SESSION_SECRET=your_super_secret_session_key_change_this
CLIENT_URL=https://your-frontend-url.netlify.app
```

---

## ✅ Pre-Deployment Checklist

- [ ] Push code to GitHub
- [ ] Set up MongoDB Atlas database
- [ ] Configure environment variables
- [ ] Test API endpoints
- [ ] Update CORS settings in `backend/server.js`
- [ ] Build frontend locally to test: `npm run build`
- [ ] Test backend locally: `cd backend && npm start`

---

## 🌐 DNS & Custom Domain (Optional)

### Add Custom Domain to Netlify:
1. Go to Site settings → Domain management
2. Add custom domain
3. Update DNS records at your domain registrar

### Add Custom Domain to Render/Railway:
1. Go to Settings → Custom domains
2. Add your domain
3. Update DNS CNAME records

---

## 📊 Post-Deployment

### Test Your Live Site:
1. Visit your Netlify URL
2. Create an account
3. Test all features:
   - Login/Signup
   - Create groups
   - Join groups
   - Calendar
   - Real-time chat (if Socket.io is deployed)

### Monitor Your App:
- **Frontend**: Netlify Analytics
- **Backend**: Render/Railway logs
- **Database**: MongoDB Atlas monitoring

---

## 🐛 Common Deployment Issues

### Issue: CORS Error
**Solution:** Update backend `server.js` CORS settings:
```javascript
app.use(cors({
  origin: ['https://your-frontend-url.netlify.app', 'http://localhost:5173'],
  credentials: true
}));
```

### Issue: API Not Found (404)
**Solution:** Check `VITE_API_URL` environment variable in Netlify

### Issue: MongoDB Connection Failed
**Solution:** 
- Verify connection string
- Whitelist IP address: `0.0.0.0/0`
- Check username/password

### Issue: Build Failed on Netlify
**Solution:**
- Check Node version (use Node 18+)
- Verify all dependencies are in `package.json`
- Check build logs for errors

---

## 🚀 Quick Deploy Script

Create `deploy.sh`:
```bash
#!/bin/bash

echo "🚀 Deploying Study Group Finder..."

# Push to GitHub
git add .
git commit -m "Deploy: $(date)"
git push origin main

echo "✅ Pushed to GitHub!"
echo "📦 Check Netlify for automatic deployment"
echo "🔗 Your site will be live in 2-3 minutes"
```

Make executable: `chmod +x deploy.sh`
Run: `./deploy.sh`

---

## 📱 Mobile Optimization

The site is already responsive! Test on:
- Mobile browsers
- Tablets
- Different screen sizes

---

## 🎉 You're Ready to Deploy!

Follow the steps above and your Study Group Finder will be live and accessible to everyone worldwide!

**Recommended Stack:**
- **Frontend**: Netlify (Free tier, auto-deploy from GitHub)
- **Backend**: Render (Free tier)
- **Database**: MongoDB Atlas (Free tier, 512MB)

Total Cost: **$0/month** 🎊

---

**Need help?** Check the troubleshooting section or deployment logs.

**Happy Deploying!** 🚀
