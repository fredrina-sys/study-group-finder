# 🚀 Quick Start Guide - Study Group Finder

## Prerequisites Check

You need:
- ✅ Node.js (already have npm, so this is installed)
- ❌ MongoDB (needs to be installed)
- Firebase (optional for full auth, can demo without it)

## 📦 Install MongoDB

### Windows:
1. Download MongoDB Community Server: https://www.mongodb.com/try/download/community
2. Run the installer, choose "Complete" installation
3. Install as a Service (check the box)
4. After installation, MongoDB should start automatically

### Verify MongoDB:
```powershell
mongod --version
```

## ⚡ Super Quick Start (3 Steps)

### Step 1: Start MongoDB
```powershell
# If installed as service, it should already be running
# Or manually start it:
net start MongoDB
```

### Step 2: Start Backend (New Terminal)
```powershell
cd backend
npm run dev
```

Wait for: `✅ MongoDB connected` and `🚀 Server running on port 5000`

### Step 3: Start Frontend (New Terminal)
```powershell
npm run dev
```

Open browser to: http://localhost:5173

## 🎯 Alternative: Use the Start Script

```powershell
# Run this single command (after MongoDB is installed)
./start-all.ps1
```

This will open 2 terminal windows automatically!

## 🧪 Testing Without Firebase

The app will work in demo mode without Firebase. You can:
1. Visit the landing page
2. Browse the UI
3. See the dashboard layout
4. Test the matching system with dummy data

To get full Google OAuth:
1. Create a Firebase project (free)
2. Enable Google Auth
3. Add credentials to `.env` files
4. See SETUP.md for details

## 📋 What's Already Set Up

✅ Backend server configured
✅ Frontend configured  
✅ Dependencies installed
✅ Socket.io ready for real-time chat
✅ API routes created
✅ Database models ready
✅ UI components ready

## 🎨 Features You Can Test Right Away

Once both servers are running:

### 1. Landing Page
- Modern hero section
- Feature highlights
- Responsive design

### 2. Dashboard
- Role selection (Learner/Teacher)
- Interest input
- Match viewing

### 3. Groups
- Create study groups
- Browse available groups
- Join/leave groups

### 4. Real-time Chat
- Private messaging
- Group chat
- Typing indicators

### 5. Calendar
- Schedule study sessions
- View upcoming events
- Set reminders

## 🆘 Troubleshooting

### "MongoDB connection error"
- Install MongoDB (see above)
- Make sure it's running: `net start MongoDB`
- Check the connection string in `backend/.env`

### "Port 5000 already in use"
```powershell
netstat -ano | findstr :5000
taskkill /PID <PID_NUMBER> /F
```

### "Port 5173 already in use"
```powershell
netstat -ano | findstr :5173
taskkill /PID <PID_NUMBER> /F
```

### Backend won't start
- Check you're in the `backend` folder
- Run `npm install` again
- Check `.env` file exists

### Frontend won't start
- Check you're in the root folder
- Run `npm install` again  
- Check `.env` file exists

## 🌐 URLs

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **API Health**: http://localhost:5000/api/health

## 📝 Next Steps

1. ✅ Install MongoDB
2. ✅ Run the servers
3. ✅ Test the basic features
4. 🎯 Add Firebase for Google OAuth (optional)
5. 🎯 Customize the UI
6. 🎯 Add more features

## 💡 Pro Tips

- Use two separate terminal windows for backend and frontend
- Keep MongoDB running in the background
- Check the browser console for any errors
- Backend logs show API requests in real-time
- Use different browsers to test chat between users

## 🔥 Demo Workflow

1. Open app → See landing page
2. Click "Dashboard" → Choose role (Learner/Teacher)
3. Add interests (e.g., "Python", "JavaScript")
4. View suggested matches
5. Create a study group
6. Test the chat feature
7. Schedule a study session on the calendar

---

**Need help? Check SETUP.md for detailed instructions!**

**Ready to build? Let's go! 🚀**
