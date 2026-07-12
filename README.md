# 💬 TalkSphere - Full Stack Real-Time Chat App 🚀

![Demo App](/frontend/public/screenshot-for-readme.png)

TalkSphere is a full-stack, real-time chat application that visually and functionally mimics Apple's iMessage. Users can sign up, browse contacts, send text messages, and share images/videos — all in real time, with online presence tracking.

---

## ✨ Features & Highlights

- **Real-time messaging**: Powered by Socket.io WebSocket server.
- **Authentication**: Managed via Clerk (OAuth + email/password).
- **Media uploads**: Integrated with ImageKit CDN for sharing images and videos.
- **Database**: MongoDB (Mongoose ODM) for robust data storage.
- **Online User Presence Tracking**: Know when your friends are online.
- **Customization**: 11 beautiful color presets + light/dark mode and 13 macOS-style chat backgrounds.
- **Keyboard sounds**: Optional typing sound effects for an immersive experience.
- **Responsive UI**: Built with React, Tailwind CSS, and Hero UI.

---

## 🛠️ Project Setup Instructions

### Prerequisites

Ensure you have the following installed and set up:
- Node.js (v18 or higher)
- A free [MongoDB Atlas](https://cloud.mongodb.com) cluster (or local MongoDB)
- A free [Clerk](https://clerk.com) application for authentication
- A free [ImageKit](https://imagekit.io) account (optional, for media uploads)

### 1. Clone the repository

```bash
git clone <repo-url>
cd TalkSphere
```

### 2. Install Dependencies

You'll need to install dependencies for both the frontend and backend separately.

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

---

## 🧪 Environment Variables

Create `.env` files in both the `backend` and `frontend` directories using the reference below.

### Backend (`backend/.env`)

| Variable | Description | Example |
|---|---|---|
| `PORT` | TCP port Express listens on | `3000` |
| `NODE_ENV` | `development` or `production` | `development` |
| `MONGO_URI` | MongoDB connection string | `mongodb+srv://...` |
| `CLERK_PUBLISHABLE_KEY` | Clerk public key | `pk_test_...` |
| `CLERK_SECRET_KEY` | Clerk secret key | `sk_test_...` |
| `CLERK_WEBHOOK_SIGNING_SECRET`| Webhook signature verification secret | `whsec_...` |
| `IMAGEKIT_PRIVATE_KEY` | *(Optional)* ImageKit server-side upload key | `private_...` |
| `FRONTEND_URL` | Full URL of the frontend | `http://localhost:5173` |

### Frontend (`frontend/.env`)

| Variable | Description | Example |
|---|---|---|
| `VITE_CLERK_PUBLISHABLE_KEY` | Clerk publishable key for browser JS | `pk_test_...` |

*(Note: Vite requires variables to be prefixed with `VITE_` to be exposed to the browser bundle.)*

---

## 🚀 Steps to Run the Application

### Running the Backend

1. Navigate to the `backend` directory.
2. Start the development server.

```bash
cd backend
npm run dev
```
> The backend server will start on `http://localhost:3000` (or your configured `PORT`).

*(Optional)* Seed the database with 20 fake users for local testing:
```bash
npm run db:seed
```

### Running the Frontend

1. Open a new terminal instance and navigate to the `frontend` directory.
2. Start the Vite development server.

```bash
cd frontend
npm run dev
```
> The frontend application will be accessible at `http://localhost:5173`.

---

## 🏗️ Design Decisions

- **Clerk for Authentication**: Chosen for its zero-effort OAuth, email/password, and MFA support. It removes the need for manual password hashing and session management.
- **Webhook-Based User Sync**: Clerk acts as the source of truth for identity. Webhooks (`user.created`, `user.updated`, `user.deleted`) keep the MongoDB User collection automatically synced with Clerk.
- **ImageKit for Media**: Offers a generous free tier. Utilizing server-side uploads ensures private keys never reach the browser, and its URL-transform API allows on-the-fly image optimization.
- **Multer `memoryStorage`**: Files are held in RAM and uploaded directly to ImageKit — eliminating disk I/O and temporary file cleanup.
- **Zustand for State Management**: Provides a minimal boilerplate solution for global state (auth, chat, UI state) without needing complex context providers, except where React Context is intentionally used for global CSS side effects (themes).
- **Monolithic Deployment (Docker)**: In production, the Express backend serves both the API and the Vite-built static frontend files from `/public`, eliminating the need for a separate static hosting service.

---

## 🧠 Assumptions Made

- **Identity Provider**: It is assumed that Clerk will handle all user identity edge-cases (forgot password, email verification). The MongoDB database purely acts as an app-level profile store linked via `clerkId`.
- **Media Uploads**: If the `IMAGEKIT_PRIVATE_KEY` is omitted, the app assumes media uploads are disabled. It will return a 500 error for media requests, but text messaging will continue to function normally.
- **Local Development**: Assumes ports `3000` (backend) and `5173` (frontend) are available.
- **Environment**: Assumes the deployment environment supports Node.js and can run background cron jobs (e.g., Render keep-alive pings).

---

## 🌟 Bonus Features Implemented

- **Authentication / Identity**: User login and registration functionality is seamlessly managed via Clerk OAuth/Email.
- **Online/Offline User Status**: Integrated real-time presence tracking. The server maintains an in-memory map (`userSocketMap`) of connected clients and broadcasts `getOnlineUsers` events, instantly updating UI indicators when contacts go on or offline.
- **Store Messages in MongoDB**: Complete chat history is durably stored in MongoDB via Mongoose schemas (`senderId`, `receiverId`, `text`, `image`, `video`, timestamps).
- **Production Deployment Ready (Render)**: Includes a multi-stage `Dockerfile` capable of building and running the entire full-stack app as a single service. Includes cron-based keep-alive mechanisms to prevent free-tier spindowns on hosting platforms like Render.
  - *Live Deployment*: Ready to be pushed to Render or Railway via Docker image.

---

*This project was built with a focus on modern web development practices, prioritizing performance, real-time interactivity, and a premium user experience.*
