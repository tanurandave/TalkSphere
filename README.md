# 💬 TalkSphere – Real-Time Full Stack Chat Application

<p align="center">

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb)
![Socket.io](https://img.shields.io/badge/Socket.io-Real--Time-black?logo=socket.io)
![Clerk](https://img.shields.io/badge/Authentication-Clerk-6C47FF)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38BDF8?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-blue)

</p>

---

## 🌐 Live Demo

🚀 **Try the application**

### https://talksphere-frontend.onrender.com

---

## 📸 Preview

![TalkSphere Screenshot](frontend/public/screenshot.png)

---

# 📖 About

TalkSphere is a modern **real-time messaging application** inspired by Apple's **iMessage**.

It enables users to communicate instantly through text, images, and videos while displaying live online status using WebSockets.

The application focuses on delivering a clean UI, fast messaging, secure authentication, and an immersive chatting experience.

---

# ✨ Features

## 🔐 Authentication

- Clerk Authentication
- Email & Password Login
- Google OAuth
- Secure Session Management
- Protected Routes

---

## 💬 Real-Time Messaging

- Instant messaging
- Socket.io WebSockets
- Typing experience
- Real-time message delivery
- Message timestamps

---

## 🟢 Presence System

- Online users
- Offline detection
- Live status updates
- Active connections tracking

---

## 📷 Media Sharing

- Image Upload
- Video Upload
- ImageKit CDN Integration
- Optimized media delivery

---

## 🎨 Personalization

- 11 Theme Colors
- Dark Mode
- Light Mode
- 13 macOS Chat Wallpapers
- Optional Keyboard Typing Sounds

---

## 📱 Responsive UI

- Desktop Friendly
- Tablet Support
- Mobile Responsive
- Apple iMessage Inspired Design

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS
- Hero UI
- Zustand
- Socket.io Client
- Clerk

## Backend

- Node.js
- Express.js
- Socket.io
- MongoDB
- Mongoose
- Multer
- ImageKit

## Deployment

- Render
- MongoDB Atlas

---

# 📂 Project Structure

```
TalkSphere
│
├── frontend
│   ├── src
│   ├── public
│   └── ...
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── socket
│   └── ...
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone <repository-url>

cd TalkSphere
```

---

## Install Dependencies

### Backend

```bash
cd backend
npm install
```

### Frontend

```bash
cd frontend
npm install
```

---

# 🔑 Environment Variables

## Backend (.env)

```env
PORT=3000

NODE_ENV=development

MONGO_URI=

CLERK_PUBLISHABLE_KEY=

CLERK_SECRET_KEY=

CLERK_WEBHOOK_SIGNING_SECRET=

IMAGEKIT_PRIVATE_KEY=

FRONTEND_URL=http://localhost:5173
```

---

## Frontend (.env)

```env
VITE_CLERK_PUBLISHABLE_KEY=
```

---

# ▶️ Running Locally

## Start Backend

```bash
cd backend

npm run dev
```

Backend runs on

```
http://localhost:3000
```

---

## Seed Database (Optional)

```bash
npm run db:seed
```

---

## Start Frontend

```bash
cd frontend

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

---

# 🚀 Production Deployment

The project is deployment-ready.

Frontend is deployed on **Render**

### Live URL

https://talksphere-frontend.onrender.com

Backend supports:

- Docker
- Render
- Railway
- Node.js Hosting

---

# 🏗 Architecture

```
                 Clerk Authentication
                        │
                        ▼
                 Express Backend
                        │
        ┌───────────────┼───────────────┐
        │               │               │
        ▼               ▼               ▼
    MongoDB         Socket.io      ImageKit CDN
        │               │
        └───────────────┘
                ▲
                │
         React Frontend
```

---

# 💡 Design Decisions

### Clerk

- Secure authentication
- OAuth
- Session management

### Socket.io

- Instant communication
- Online presence
- Live updates

### MongoDB

- Flexible schema
- Fast document storage

### ImageKit

- CDN
- Optimized media
- Secure uploads

### Zustand

- Lightweight state management
- Simple global store

---

# 🌟 Highlights

✅ Real-Time Chat

✅ Online Presence

✅ Media Sharing

✅ Dark Mode

✅ Theme Customization

✅ Apple Inspired UI

✅ Clerk Authentication

✅ MongoDB Storage

✅ Socket.io

✅ Responsive Design

---

# 📈 Future Improvements

- Read Receipts
- Voice Messages
- Video Calling
- Group Chats
- Emoji Reactions
- Message Search
- Push Notifications
- End-to-End Encryption

---

# 👨‍💻 Author

**Tanuja Randave**

Full Stack Software Engineer

---

# ⭐ Support

If you enjoyed this project,

⭐ Star the repository

🍴 Fork it

🐛 Open an Issue

🚀 Contribute
