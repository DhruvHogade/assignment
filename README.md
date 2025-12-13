# TaskFlow - Scalable Web Application

A modern, full-stack task management application with JWT authentication, built with Next.js and Node.js/Express.


## 🎥 Demo Video
[Watch the Demo Video](https://drive.google.com/file/d/1AOrIe2wxigEwM5ruqSR4Wr8groeBOwSi/view?usp=sharing)

## 🚀 Features

- **Authentication**: Secure JWT-based signup/login/logout
- **Dashboard**: Overview with task statistics and quick actions
- **Task Management**: Full CRUD with search, filter, and status updates
- **Profile Management**: Update profile and change password
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern UI**: Dark theme with glassmorphism effects

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14, TypeScript, TailwindCSS |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose |
| Auth | JWT, bcryptjs |

## 📁 Project Structure

```
├── backend/              # Express API server
│   ├── config/           # Database configuration
│   ├── middleware/       # Auth & error handling
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API routes
│   └── server.js         # Entry point
│
├── frontend/             # Next.js application
│   └── src/
│       ├── app/          # Pages (App Router)
│       ├── components/   # React components
│       ├── context/      # Auth context
│       └── lib/          # API client & utilities
│
├── API_DOCS.md           # API documentation
└── SCALING_NOTES.md      # Production scaling guide
```

## 🏃 Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

### Backend Setup

```bash
cd backend
npm install

# Configure environment
# Edit .env with your MongoDB URI

npm run dev
# Server runs on http://localhost:5000
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
# App runs on http://localhost:3000
```

## 🔐 Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT tokens with 7-day expiry
- Protected API routes with middleware
- Input validation on client and server
- Error handling without sensitive data exposure

## 📚 Documentation

- [API Documentation](./API_DOCS.md) - Complete API reference
- [Scaling Notes](./SCALING_NOTES.md) - Production deployment guide

## 🎨 UI/UX

- Dark theme with vibrant accent colors
- Glassmorphism card effects
- Smooth animations and transitions
- Responsive sidebar navigation
- Loading states and error feedback

## ✨ Extra Features

### 🌍 Multi-Language Support
- **Live Translation**: Real-time content translation using MyMemory API.
- **13+ Languages**: Support for all major Indian languages (Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Gujarati, Marathi, Punjabi, Odia, Assamese, Urdu) in addition to English.
- **Smart Caching**: Efficient in-memory caching strategy to minimize API calls and improve performance.
- **Seamless Integration**: Translated text updates automatically across the UI without page reloads.

### 🎨 Advanced Theming
- **Dynamic Themes**: 10 distinct, curated themes powered by DaisyUI (Dark, Light, Cupcake, Cyberpunk, Synthwave, Forest, Aqua, Dracula, Night, Luxury).
- **Persistent Selection**: User's theme preference is saved in `localStorage` and persists across sessions and page reloads.
- **Semantic Styling**: All components use semantic utility classes (primary, secondary, accent, base-100) ensuring consistent and accessible contrast ratios across all themes.

## 📝 License

MIT
