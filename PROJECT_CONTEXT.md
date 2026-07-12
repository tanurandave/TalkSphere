# iMessage Clone — Project Context Document

> **Audience**: Humans and AI assistants alike.  
> **Purpose**: A single source of truth that explains what this project is, how every piece fits together, and how to get it running from scratch.

---

## 1. What Is This Project?

A **full-stack, real-time chat application** that visually and functionally mimics Apple's iMessage. Users can sign up, browse contacts, send text messages, and share images/videos — all in real time, with online presence tracking.

| Feature | Detail |
|---|---|
| Real-time messaging | Socket.io WebSocket server |
| Authentication | Clerk (OAuth + email/password) |
| Media uploads | ImageKit CDN |
| Database | MongoDB (Mongoose ODM) |
| Deployment | Docker / Render |
| Themes | 11 color presets + light/dark mode |
| Wallpapers | 13 macOS-style chat backgrounds |
| Keyboard sounds | Optional typing sound effects |

---

## 2. Monorepo Layout

```
imessage/                          ← repo root
├── Dockerfile                     ← Multi-stage build (frontend → backend → runtime)
├── .dockerignore
├── .gitignore                     ← .env is ignored
├── README.md
│
├── backend/                       ← Node.js / Express API
│   ├── package.json
│   └── src/
│       ├── index.js               ← Server entry point
│       ├── controllers/
│       │   ├── auth.controller.js
│       │   └── message.controller.js
│       ├── lib/
│       │   ├── db.js              ← MongoDB connect
│       │   ├── cron.js            ← Keep-alive ping (prod only)
│       │   ├── imagekit.js        ← Media upload helper
│       │   └── socket.js          ← Socket.io server + online-user map
│       ├── middleware/
│       │   ├── auth.middleware.js ← Clerk JWT → User lookup
│       │   └── upload.middleware.js ← Multer (images + videos, max 25 MB)
│       ├── models/
│       │   ├── user.model.js
│       │   └── message.model.js
│       ├── routes/
│       │   ├── auth.route.js
│       │   └── message.route.js
│       ├── seeds/
│       │   └── user.seed.js       ← 20 fake users for local testing
│       └── webhooks/
│           └── clerk.webhook.js   ← Syncs Clerk users → MongoDB
│
└── frontend/                      ← React / Vite SPA
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx               ← Entry point (ClerkProvider, BrowserRouter)
        ├── App.jsx                ← Routes + auth guard
        ├── index.css              ← Global styles
        ├── components/
        │   ├── auth/              ← AuthActionPanel, AuthCardShell, AuthHeader,
        │   │                         AuthHeroPanel, AuthHeroPattern
        │   ├── chat/              ← AvatarWithOnlineIndicator, ChatComposer,
        │   │                         ChatHeader, ChatSidebar, ConversationRow,
        │   │                         MessageBubble, MessageList, MessageVideo,
        │   │                         NoConversationPlaceholder
        │   ├── AppLogo.jsx
        │   ├── PageLoader.jsx
        │   ├── ThemePresetPicker.jsx
        │   ├── ThemeToggle.jsx
        │   └── WallpaperPicker.jsx
        ├── context/
        │   ├── ThemeContext.jsx   ← light/dark + color preset provider
        │   ├── WallpaperContext.jsx ← chat background provider
        │   ├── theme.js
        │   └── wallpaper.js
        ├── data/
        │   ├── herouiThemePresets.js ← 11 color themes
        │   └── wallpapers.js      ← 13 macOS wallpapers
        ├── hooks/
        │   ├── useKeyboardSound.js
        │   ├── useMediaQuery.js
        │   ├── useScrollToBottom.js
        │   └── useSelectedConversation.js
        ├── lib/
        │   ├── axios.js           ← Axios instance (baseURL auto-switches dev/prod)
        │   ├── imagekit.js        ← URL transform helpers
        │   └── utils.js
        ├── pages/
        │   ├── AuthPage.jsx
        │   └── ChatPage.jsx
        ├── store/
        │   ├── useAuthStore.js    ← Zustand: auth state + socket lifecycle
        │   └── useChatStore.js    ← Zustand: messages, conversations, UI state
        └── styles/
            └── heroui-theme-presets.css
```

---

## 3. Architecture & Data Flow

```
Browser (React SPA)
  │
  │  HTTP (Axios, /api/*)          WebSocket (Socket.io)
  ▼                                        │
Express Server (Node.js)  ←────────────────┘
  │
  ├─ Clerk middleware (JWT verification on every request)
  ├─ /api/webhooks/clerk  ← Clerk calls this when users sign up / update / delete
  ├─ /api/auth/check      ← Returns the logged-in user's MongoDB document
  ├─ /api/messages/*      ← CRUD + media upload (Multer + ImageKit)
  │
  ├─ MongoDB (Mongoose)
  │     ├─ User collection  (clerkId, email, fullName, profilePic)
  │     └─ Message collection (senderId, receiverId, text?, image?, video?)
  │
  └─ ImageKit CDN         ← Stores uploaded images and videos
```

### Authentication Flow (step by step)

1. User visits `/auth` → Clerk renders sign-in/sign-up UI.
2. On success, Clerk fires `user.created` webhook → backend upserts the user in MongoDB.
3. Frontend receives `isSignedIn = true` from `useAuth()`.
4. `App.jsx` calls `checkAuth()` → hits `GET /api/auth/check`.
5. Backend: `clerkMiddleware()` verifies JWT, `protectRoute` looks up user in MongoDB, returns user document.
6. Frontend stores `authUser` in `useAuthStore` (Zustand).
7. `connectSocket()` opens a Socket.io connection with `?userId=<mongoId>`.

### Real-time Message Flow

```
Sender types → ChatComposer → sendMessage() (Zustand)
  → POST /api/messages/send/:receiverId
  → Backend saves Message to MongoDB
  → Backend checks userSocketMap for receiver's socketId
  → io.to(receiverSocketId).emit("newMessage", message)   ← if receiver is online
  → Receiver's socket.on("newMessage") fires
  → useChatStore appends message + refreshes conversations
```

---

## 4. Environment Variables Reference

### 4.1 Backend (`backend/.env`)

| Variable | Required | Description | Where to get it |
|---|---|---|---|
| `PORT` | ✅ | TCP port Express listens on | Pick any free port (e.g. `3000`) |
| `NODE_ENV` | ✅ | `development` or `production` | Set manually |
| `MONGO_URI` | ✅ | MongoDB connection string | [MongoDB Atlas](https://cloud.mongodb.com) or local |
| `CLERK_PUBLISHABLE_KEY` | ✅ | Clerk public key (pk_test_…) | [Clerk Dashboard](https://dashboard.clerk.com) → API Keys |
| `CLERK_SECRET_KEY` | ✅ | Clerk secret key (sk_test_…) | [Clerk Dashboard](https://dashboard.clerk.com) → API Keys |
| `CLERK_WEBHOOK_SIGNING_SECRET` | ✅ | Webhook signature verification secret (whsec_…) | Clerk Dashboard → Webhooks → Signing Secret |
| `IMAGEKIT_PRIVATE_KEY` | ⚠️ Optional* | ImageKit server-side upload key | [ImageKit Dashboard](https://imagekit.io) → Settings → API Keys |
| `FRONTEND_URL` | ✅ | Full URL of the frontend (CORS + cron keep-alive) | `http://localhost:5173` (dev) or Render URL (prod) |

> *If `IMAGEKIT_PRIVATE_KEY` is missing, media uploads return a 500 error but text messages still work.

### 4.2 Frontend (`frontend/.env`)

| Variable | Required | Description | Where to get it |
|---|---|---|---|
| `VITE_CLERK_PUBLISHABLE_KEY` | ✅ | Clerk publishable key embedded in browser JS | Same value as backend's `CLERK_PUBLISHABLE_KEY` |

> **Vite rule**: Only variables prefixed `VITE_` are exposed in the browser bundle. Never put secrets (private keys, DB passwords) in the frontend `.env`.

### 4.3 Docker / CI Build Args

| Arg | Passed to | Purpose |
|---|---|---|
| `VITE_CLERK_PUBLISHABLE_KEY` | `docker build --build-arg` | Baked into the frontend bundle at build time |

---

## 5. API Endpoints

All endpoints (except the webhook and `/health`) require a valid Clerk JWT in the `Authorization` header (handled automatically by `@clerk/express` middleware).

| Method | Path | Auth | Description |
|---|---|---|---|
| `GET` | `/health` | None | Liveness probe |
| `POST` | `/api/webhooks/clerk` | Webhook sig | Syncs Clerk user events to MongoDB |
| `GET` | `/api/auth/check` | ✅ Clerk + DB | Returns the authenticated user's MongoDB document |
| `GET` | `/api/messages/users` | ✅ | Returns all users except the caller (for "New Chat" picker) |
| `GET` | `/api/messages/conversations` | ✅ | Returns conversation partners sorted by latest message |
| `GET` | `/api/messages/:id` | ✅ | Returns full message history with user `:id` |
| `POST` | `/api/messages/send/:id` | ✅ | Sends a text/image/video message to user `:id` |

---

## 6. Database Schemas

### User

```js
{
  clerkId:    String (unique, required),  // Clerk user ID — used as foreign key
  email:      String (unique, required),
  fullName:   String (required),
  profilePic: String (default: ""),       // URL from Clerk or ImageKit
  createdAt:  Date,                       // auto (timestamps: true)
  updatedAt:  Date                        // auto
}
```

### Message

```js
{
  senderId:   ObjectId → User (required),
  receiverId: ObjectId → User (required),
  text:       String (optional),   // plain text content
  image:      String (optional),   // ImageKit URL
  video:      String (optional),   // ImageKit URL
  createdAt:  Date,
  updatedAt:  Date
}
```

---

## 7. Frontend State Management (Zustand)

### `useAuthStore`

| State | Type | Description |
|---|---|---|
| `authUser` | `User \| null` | The logged-in user's MongoDB document |
| `isCheckingAuth` | `boolean` | True while `GET /api/auth/check` is in-flight |
| `onlineUsers` | `string[]` | Array of online user MongoDB IDs (from Socket.io) |
| `socket` | `Socket \| null` | Active Socket.io connection |

Key actions: `checkAuth()`, `clearAuth()`, `connectSocket()`, `disconnectSocket()`

### `useChatStore`

| State | Type | Description |
|---|---|---|
| `users` | `User[]` | All users (for "New Chat" tab) |
| `conversations` | `User[]` | Chat partners with existing history |
| `messages` | `Message[]` | Full message history for selected conversation |
| `selectedUser` | `User \| null` | The currently open conversation partner |
| `activeConversationId` | `string \| null` | The MongoDB `_id` of selected conversation |
| `searchQuery` | `string` | Sidebar search filter |
| `sidebarTab` | `"chats" \| "people"` | Active sidebar tab |
| `composerText` | `string` | Draft text in the message composer |
| `isSoundEnabled` | `boolean` | Keyboard click sounds on/off (persisted to localStorage) |
| `isSendingMedia` | `boolean` | True while a media upload is in-flight |

---

## 8. Socket.io Events

| Direction | Event | Payload | When |
|---|---|---|---|
| Server → All clients | `getOnlineUsers` | `string[]` (user IDs) | On connect / disconnect |
| Server → Receiver | `newMessage` | `Message` document | When a message is sent and receiver is online |
| Client → Server | Connection query | `{ userId: string }` | On WebSocket handshake |

---

## 9. Key Design Decisions

| Decision | Rationale |
|---|---|
| **Clerk for auth** | Zero-effort OAuth, email/password, MFA — no manual password hashing or session management needed |
| **Webhook to sync users** | Clerk is the source of truth for identity; MongoDB stores the app-level user profile. The webhook keeps them in sync automatically on create/update/delete |
| **`protectRoute` middleware** | Decouples auth verification from business logic; every protected route gets `req.user` pre-populated with the full MongoDB document |
| **ImageKit for media** | Free tier is generous; server-side upload means the private key never reaches the browser; URL-transform API allows on-the-fly image optimization |
| **Multer memoryStorage** | Files are held in RAM and uploaded directly to ImageKit — no disk I/O, no temp files to clean up |
| **Zustand for state** | Minimal boilerplate, no Provider needed (except for ThemeContext/WallpaperContext which intentionally use React Context for truly global CSS side effects) |
| **`persist` middleware** | Only `isSoundEnabled` is persisted to localStorage (user preference). All other state is ephemeral |
| **Monolith Dockerfile** | In production, Express serves both the API and the Vite-built static files, eliminating a separate static hosting service |
| **Cron keep-alive** | Free Render instances spin down after inactivity; the cron job pings `/health` every 14 minutes in production to keep the server warm |

---

## 10. Local Development Setup

### Prerequisites

- Node.js 18+  
- A free [MongoDB Atlas](https://cloud.mongodb.com) cluster (or local MongoDB)  
- A free [Clerk](https://clerk.com) application  
- A free [ImageKit](https://imagekit.io) account (optional for media)

### Steps

```bash
# 1. Clone the repo
git clone <repo-url>
cd imessage

# 2. Install backend deps
cd backend && npm install

# 3. Configure backend env
# Edit backend/.env with your actual values (file already created)

# 4. Install frontend deps
cd ../frontend && npm install

# 5. Configure frontend env
# Edit frontend/.env with your actual values (file already created)

# 6. Start the backend (in one terminal)
cd backend && npm run dev
# → Server on http://localhost:3000

# 7. Start the frontend (in another terminal)
cd frontend && npm run dev
# → App on http://localhost:5173

# 8. (Optional) Seed the database with 20 fake users
cd backend && npm run db:seed
```

### Clerk Webhook Setup (local)

Use [ngrok](https://ngrok.com) or [Clerk Dev Webhooks](https://clerk.com/docs/integrations/webhooks/overview) to forward webhooks to `http://localhost:3000/api/webhooks/clerk`.

Subscribe to events: `user.created`, `user.updated`, `user.deleted`.

---

## 11. Production Deployment (Docker / Render)

```bash
# Build the Docker image from repo root
docker build \
  --build-arg VITE_CLERK_PUBLISHABLE_KEY=pk_live_xxx \
  -t imessage-app .

# Run with all backend env vars
docker run -p 3001:3001 \
  -e PORT=3001 \
  -e NODE_ENV=production \
  -e MONGO_URI="mongodb+srv://..." \
  -e CLERK_PUBLISHABLE_KEY=pk_live_xxx \
  -e CLERK_SECRET_KEY=sk_live_xxx \
  -e CLERK_WEBHOOK_SIGNING_SECRET=whsec_xxx \
  -e IMAGEKIT_PRIVATE_KEY=private_xxx \
  -e FRONTEND_URL=https://your-app.onrender.com \
  imessage-app
```

In production, `NODE_ENV=production` activates the cron keep-alive job and Express serves the Vite build from `/public`.

---

## 12. Third-Party Services Summary

| Service | Role | Dashboard URL |
|---|---|---|
| **Clerk** | User authentication + identity | https://dashboard.clerk.com |
| **MongoDB Atlas** | Persistent data store | https://cloud.mongodb.com |
| **ImageKit** | Image/video CDN + server-side uploads | https://imagekit.io |
| **Render** | Hosting (backend + frontend as monolith) | https://render.com |

---

## 13. Glossary

| Term | Meaning in this codebase |
|---|---|
| `clerkId` | Clerk's internal user ID (e.g. `user_2abc123`) — used as the foreign key to link Clerk identity to MongoDB User |
| `authUser` | The full MongoDB User document stored in Zustand after a successful `checkAuth()` |
| `selectedUser` | The conversation partner whose messages are currently displayed |
| `userSocketMap` | In-memory object on the server: `{ mongoUserId: socketId }` — the source of truth for online presence |
| `protectRoute` | Express middleware that verifies the Clerk JWT and attaches `req.user` (MongoDB User document) |
| `withTransform()` | Frontend utility that appends ImageKit URL transform params (e.g. resize, quality) to media URLs |
| Theme preset | A named color palette (e.g. "Sky", "Spotify") applied via CSS variables to HeroUI components |
| Wallpaper | A macOS-style chat background image/gradient stored in `data/wallpapers.js` |

---

*This document was auto-generated by analysing the full source tree on 2026-07-12.*
