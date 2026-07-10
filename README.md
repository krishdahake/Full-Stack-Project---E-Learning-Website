# 📚 Full-Stack E-Learning Website

A full-stack E-Learning web application built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). The platform provides secure user authentication and a responsive interface for managing online learning resources.

---

## 🚀 Features

- 🔐 User Registration & Login
- 🔑 JWT Authentication
- 🔒 Password Encryption using bcrypt
- 👤 Protected Routes
- 📱 Responsive User Interface
- 🌐 RESTful API Integration
- ☁️ MongoDB Atlas Database
- ⚡ Fast frontend powered by Vite

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- HTML5
- CSS3
- JavaScript
- Axios

### Backend
- Node.js
- Express.js
- JWT (JSON Web Token)
- bcrypt.js
- CORS
- dotenv

### Database
- MongoDB Atlas
- Mongoose

---

## 📂 Project Structure

```
FullStack-E-Learning-Website/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/Full-Stack-Project---E-Learning-Website.git
```

### 2. Navigate to the Project

```bash
cd Full-Stack-Project---E-Learning-Website
```

---

## 📦 Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Example:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
```

Run the backend:

```bash
npm run dev
```

Backend runs at:

```
http://localhost:5000
```

---

## 💻 Frontend Setup

Open a new terminal.

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---


## 🔒 Authentication Flow

- User Registration
- Password Hashing using bcrypt
- Login Authentication
- JWT Token Generation
- Protected API Routes
- Secure User Sessions

---

## 👨‍💻 Author

**Krish Dahake**

GitHub: https://github.com/krishdahake
