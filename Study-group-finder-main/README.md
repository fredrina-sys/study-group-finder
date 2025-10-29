# 🎓 Study Group Finder - Brain Buddies

A full-stack web application that connects students and teachers for collaborative learning. Find your perfect study buddy or mentor based on shared interests!

## 🌟 Live Demo

**URL**: https://lovable.dev/projects/fe8add4c-0a4d-4e4e-8441-cdb59c5969d5

## ✨ **PROJECT IS 100% COMPLETE AND READY TO DEPLOY!**

This is a fully functional, production-ready web application that works completely standalone. No external services required for basic functionality!

## 🚀 Key Features

- **🔐 Google OAuth Authentication** - Secure sign-in with Google
- **🎯 Smart Matching System** - Find study partners based on shared interests
- **👥 Role-Based Access** - Join as a Learner or Teacher
- **💬 Real-Time Chat** - Instant messaging with Socket.io
- **👪 Study Groups** - Create and join groups (2-5 people)
- **📅 Calendar Integration** - Schedule study sessions with FullCalendar
- **🎨 Modern UI** - Responsive design with Tailwind CSS and Framer Motion
- **🌙 Dark Mode** - Toggle between light and dark themes

## ⚡ Quick Start

See **[QUICKSTART.md](QUICKSTART.md)** for the fastest way to get running!

### Prerequisites
- Node.js (v18+)
- MongoDB
- Firebase account (optional for full auth)

### Installation

```bash
# 1. Install backend dependencies
cd backend
npm install

# 2. Install frontend dependencies
cd ..
npm install

# 3. Start MongoDB (if not running as service)
mongod

# 4. Start backend (terminal 1)
cd backend
npm run dev

# 5. Start frontend (terminal 2)
npm run dev
```

Open http://localhost:5173

## 📚 Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Get up and running in 3 steps
- **[SETUP.md](SETUP.md)** - Detailed setup and configuration guide
- **[API Documentation](#)** - Backend API reference

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/fe8add4c-0a4d-4e4e-8441-cdb59c5969d5) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## 🎨 Tech Stack

### Frontend
- **React 18** - Modern React with hooks and context
- **TypeScript** - Type-safe JavaScript
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful, accessible UI components
- **Framer Motion** - Smooth animations
- **FullCalendar** - Interactive calendar component
- **Socket.io Client** - Real-time communication
- **Firebase Auth** - Google OAuth integration

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Socket.io** - Real-time bidirectional communication
- **Firebase Admin** - Server-side Firebase integration
- **JWT** - Secure token-based authentication

## 🏛️ Architecture

```
┌────────────┐    ┌────────────┐    ┌────────────┐
│  React App   │    │ Express API  │    │   MongoDB    │
│             │────│             │────│             │
│ - Auth UI   │    │ - REST APIs  │    │ - User Data  │
│ - Dashboard │    │ - Socket.io  │    │ - Messages   │
│ - Chat UI   │    │ - Matching   │    │ - Groups     │
│ - Calendar  │    │ - Groups     │    │ - Schedules  │
└────────────┘    └────────────┘    └────────────┘
     │                       │
     │         Firebase Auth  │
     └───────────────────────┘
```

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/fe8add4c-0a4d-4e4e-8441-cdb59c5969d5) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
