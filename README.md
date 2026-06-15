# TaskFlow Pro - Production MERN Stack Project Management Dashboard

A professional, full-stack project management application built with **React.js**, **Node.js**, **Express.js**, and **MongoDB**. Features JWT authentication, CRUD operations, responsive design, and cloud deployment.

## 🚀 Features

✅ **User Authentication** - Register, login with JWT tokens  
✅ **Task Management** - Create, read, update, delete tasks  
✅ **Dashboard** - View statistics and task overview  
✅ **Board View** - Kanban-style columns (Todo, In Progress, Completed)  
✅ **Drag & Drop** - Move tasks between columns (coming soon)  
✅ **Task Filtering** - Filter by priority, status  
✅ **Image Upload** - Attach images to tasks with Multer  
✅ **Protected Routes** - Secure endpoints with JWT middleware  
✅ **Role-Based Access** - Admin and User roles  
✅ **Responsive Design** - Mobile, tablet, desktop support  
✅ **Professional UI** - Modern styling with animations  

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React.js 18, Vite, Axios, React Router |
| **Backend** | Node.js, Express.js, Mongoose ODM |
| **Database** | MongoDB Atlas (Cloud) |
| **Authentication** | JWT (jsonwebtoken), bcryptjs |
| **File Upload** | Multer |
| **Styling** | CSS3 with modern animations |

## 📁 Project Structure

```
taskflow-pro/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── [CSS files]
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Board.jsx
│   │   │   ├── Profile.jsx
│   │   │   └── [CSS files]
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── .gitignore
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── taskRoutes.js
│   │   └── uploadRoutes.js
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── .gitignore
│   └── .env.example
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14+)
- npm or yarn
- MongoDB Atlas account

### Backend Setup

```bash
cd backend
npm install

# Create .env file (use .env.example as template)
cp .env.example .env

# Add your MongoDB URI
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/taskflow-pro
JWT_SECRET=your_secret_key_here
PORT=5000

# Start server
npm start
# or for development with auto-reload
npm run dev
```

Backend runs on: `http://localhost:5000`

### Frontend Setup

```bash
cd frontend
npm install

# Start development server
npm run dev
```

Frontend runs on: `http://localhost:5173`

## 📡 API Endpoints

### Authentication
```
POST   /auth/register          Register new user
POST   /auth/login             Login & get JWT token
```

### Tasks
```
POST   /tasks/add              Create task (protected)
GET    /tasks/all              Get all user tasks (protected)
PUT    /tasks/update/:id       Update task (protected)
DELETE /tasks/delete/:id       Delete task (protected)
```

### Upload
```
POST   /upload/image           Upload image file (protected)
```

## 🔐 Authentication Flow

1. User registers with email & password
2. Password hashed with bcryptjs (10 rounds)
3. Login generates JWT token (24-hour expiration)
4. Token stored in localStorage on client
5. Axios interceptor adds token to all requests
6. Backend middleware verifies token before processing

## 📊 Database Models

### User Schema
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (user/admin),
  profileImage: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Task Schema
```javascript
{
  title: String (required),
  description: String,
  status: String (todo/in-progress/completed),
  priority: String (low/medium/high),
  dueDate: Date,
  image: String,
  createdBy: ObjectId (User reference),
  category: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🧪 Testing with Postman

### Register User
```bash
POST http://localhost:5000/auth/register
Body: {
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

### Login
```bash
POST http://localhost:5000/auth/login
Body: {
  "email": "john@example.com",
  "password": "password123"
}
Response: { "token": "eyJhbGc...", "user": {...} }
```

### Create Task (with token)
```bash
POST http://localhost:5000/tasks/add
Headers: { "Authorization": "Bearer eyJhbGc..." }
Body: {
  "title": "Build UI",
  "description": "Create dashboard",
  "priority": "high"
}
```

## 🎨 UI Features

- Modern gradient design with purple/indigo theme
- Smooth animations and transitions
- Responsive grid layouts
- Professional color scheme
- Loading states
- Error handling with user-friendly messages
- Mobile-first responsive design

## 🚢 Deployment

### Backend (Render)
1. Push code to GitHub
2. Connect Render to GitHub repo
3. Select `/backend` as root directory
4. Add environment variables (MONGO_URI, JWT_SECRET)
5. Deploy!

### Frontend (Vercel)
1. Push code to GitHub
2. Import project to Vercel
3. Select `/frontend` as root directory
4. Add environment variable `VITE_API_URL=YOUR_BACKEND_URL`
5. Deploy!

## 📝 Environment Variables

### Backend (.env)
```
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_secret_key
PORT=5000
```

### Frontend (.env.example)
```
VITE_API_URL=http://localhost:5000
```

## 🎓 What You'll Learn

This project demonstrates:

✅ Full-stack MERN architecture  
✅ JWT authentication & authorization  
✅ RESTful API design  
✅ Database design with Mongoose  
✅ Component-based React development  
✅ Context API for state management  
✅ Responsive CSS design  
✅ Error handling & validation  
✅ File upload handling  
✅ Cloud deployment  

## 💡 Future Enhancements

- [ ] Drag-and-drop task reordering (react-beautiful-dnd)
- [ ] Advanced filtering and search
- [ ] Task comments and collaboration
- [ ] Real-time notifications (Socket.io)
- [ ] Dark mode toggle
- [ ] Export tasks as PDF
- [ ] Task categories and tags
- [ ] Team collaboration features
- [ ] Email notifications
- [ ] Activity logging

## 🤝 Contributing

This is a learning project. Feel free to fork and extend!

## 📄 License

MIT License - Use freely for learning and projects

## 👨‍💻 Author

Created as a professional Week 4 capstone MERN stack project.

---

**Build once, learn forever. Scale it later.** 🚀
