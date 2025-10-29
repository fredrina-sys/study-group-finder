# 🎓 Study Group Finder - Setup Guide

A full-stack web application that connects learners and teachers for collaborative study sessions.

## 🚀 Features

- **Google OAuth Authentication** - Secure login with Google
- **Role-Based System** - Choose to be a Learner or Teacher
- **Smart Matching** - AI-powered matching based on interests and subjects
- **Real-Time Chat** - Socket.io powered instant messaging
- **Study Groups** - Create and join study groups (2-5 people)
- **Calendar & Scheduling** - Schedule study sessions with FullCalendar
- **Responsive Design** - Works seamlessly on mobile and desktop
- **Dark Mode** - Eye-friendly dark theme toggle

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v6 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **bun** package manager
- **Firebase Account** (for Google OAuth) - [Firebase Console](https://console.firebase.google.com/)

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd brain-buddies-main
```

### 2. Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable **Google Sign-In** in Authentication > Sign-in method
4. Go to Project Settings > General and copy your Firebase config
5. Go to Project Settings > Service Accounts and generate a new private key (JSON file)

### 3. Configure Backend

```bash
cd backend

# Install dependencies
npm install

# Copy environment template
copy .env.example .env

# Edit .env file with your Firebase credentials
notepad .env
```

Update `.env` with your Firebase credentials:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/study-group-finder
JWT_SECRET=your_random_secret_key_here
SESSION_SECRET=your_session_secret_here
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
CLIENT_URL=http://localhost:5173
```

### 4. Configure Frontend

```bash
cd ..

# Install dependencies
npm install

# Copy environment template
copy .env.example .env

# Edit .env file
notepad .env
```

Update `.env` with your Firebase web config:

```env
VITE_API_URL=http://localhost:5000/api
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
```

### 5. Start MongoDB

```bash
# Windows (if MongoDB is installed as a service)
net start MongoDB

# Or run mongod directly
mongod --dbpath "C:\data\db"

# Mac/Linux
mongod --dbpath /data/db
```

## ▶️ Running the Application

### Option 1: Run Both Servers Simultaneously

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### Option 2: Using PowerShell (Windows)

Create a file `start-all.ps1`:

```powershell
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev"
```

Then run:
```bash
./start-all.ps1
```

## 🌐 Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **Socket.io**: http://localhost:5000

## 📱 Usage Guide

### First Time Setup

1. **Visit** http://localhost:5173
2. **Click** "Sign Up" or "Login"
3. **Authenticate** with Google
4. **Choose** your role: **Learner** or **Teacher**
5. **Add** your interests (if Learner) or expertise (if Teacher)
6. **Complete** your profile

### As a Learner

1. **Dashboard** - View potential matches based on your interests
2. **Browse Matches** - Accept or reject study buddy suggestions
3. **Join Groups** - Find and join existing study groups
4. **Chat** - Message with matched learners or teachers
5. **Schedule** - Set up study sessions on the calendar

### As a Teacher

1. **Dashboard** - See learners requesting guidance in your expertise areas
2. **Accept Requests** - Choose learners you want to mentor
3. **Create Groups** - Start study groups for specific topics
4. **Chat** - Provide guidance through real-time messaging
5. **Schedule** - Plan teaching sessions

## 🧪 Testing Features

### Test the Matching System

1. Create 2-3 user accounts with different roles
2. Add overlapping interests (e.g., "Python", "Data Structures")
3. Check the Dashboard to see suggested matches
4. Accept/reject matches to test the flow

### Test Real-Time Chat

1. Open the app in two different browsers (or incognito mode)
2. Login as different users
3. Match them together
4. Send messages and see real-time updates

### Test Group Features

1. Create a study group as one user
2. Join the group with another user account
3. Test group chat functionality
4. Schedule a group study session

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
mongod --dbpath "C:\data\db"
```

### Port Already in Use
```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Frontend port 5173
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### Firebase Authentication Error
- Double-check your Firebase config in both `.env` files
- Ensure Google Sign-In is enabled in Firebase Console
- Verify authorized domains include `localhost`

### Socket.io Connection Failed
- Check that backend is running on port 5000
- Verify CORS settings in `backend/server.js`
- Check browser console for connection errors

## 📂 Project Structure

```
brain-buddies-main/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── socket/          # Socket.io handlers
│   ├── middleware/      # Auth middleware
│   └── server.js        # Express server
├── src/
│   ├── components/      # React components
│   ├── contexts/        # React contexts
│   ├── lib/            # Utilities
│   ├── pages/          # Page components
│   └── services/       # API & Socket services
└── public/             # Static assets
```

## 🎨 Tech Stack

### Frontend
- **React** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Firebase Auth** - Authentication
- **Socket.io Client** - Real-time communication
- **FullCalendar** - Calendar/scheduling
- **Framer Motion** - Animations

### Backend
- **Node.js** - Runtime
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Socket.io** - Real-time communication
- **Firebase Admin** - Auth verification

## 📝 Environment Variables Reference

### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/study-group-finder |
| JWT_SECRET | Secret for JWT tokens | your_random_secret |
| SESSION_SECRET | Express session secret | another_secret |
| FIREBASE_PROJECT_ID | Firebase project ID | my-project-123 |
| FIREBASE_PRIVATE_KEY | Firebase admin private key | -----BEGIN PRIVATE KEY----- |
| FIREBASE_CLIENT_EMAIL | Firebase service account email | firebase-adminsdk@... |
| CLIENT_URL | Frontend URL | http://localhost:5173 |

### Frontend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| VITE_API_URL | Backend API URL | http://localhost:5000/api |
| VITE_FIREBASE_API_KEY | Firebase web API key | AIzaSy... |
| VITE_FIREBASE_AUTH_DOMAIN | Firebase auth domain | my-project.firebaseapp.com |
| VITE_FIREBASE_PROJECT_ID | Firebase project ID | my-project-123 |
| VITE_FIREBASE_STORAGE_BUCKET | Firebase storage bucket | my-project.appspot.com |
| VITE_FIREBASE_MESSAGING_SENDER_ID | Firebase sender ID | 123456789 |
| VITE_FIREBASE_APP_ID | Firebase app ID | 1:123...:web:abc... |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 💬 Support

If you encounter any issues, please create an issue in the GitHub repository.

---

**Happy Learning! 📚**
