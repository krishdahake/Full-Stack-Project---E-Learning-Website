# 📘 Learn Better — MERN E-Learning Website

A complete **E-Learning Platform** built with the **MERN Stack (MongoDB, Express, React, Node.js)**.  
This project includes **user authentication**, protected routes, attractive UI with **dark/light theme**, and a **course display system**.  

> 🚀 Fully working **Full-Stack Project** — perfect for demonstration and academic submission.

---

## 🪶 Features

- 🔐 **User Authentication** (Signup / Login) using JWT  
- 💡 **Protected Routes** – only logged-in users can access dashboard  
- 🌓 **Dark / Light Theme Toggle**  
- 🎓 **Courses Section** – shows available courses with details modal  
- 📚 **My Learning Section** – for enrolled courses  
- 🧩 **Backend + Frontend Integration** (MERN Stack)  
- 🌐 **MongoDB Atlas Database Connection**

---

## 🗂️ Folder Structure

fullstack-auth-app/
│
├── backend/
│ ├── package.json
│ ├── server.js
│ ├── config/
│ │ └── db.js # Database connection
│ ├── models/
│ │ └── User.js # User schema/model
│ ├── routes/
│ │ └── authRoutes.js # Signup/Login routes
│ ├── controllers/
│ │ └── authController.js # Logic for signup/login
│ ├── middleware/
│ │ └── authMiddleware.js # Verify JWT token
│ └── utils/
│ └── generateToken.js # JWT generation helper
│
├── frontend/
│ ├── package.json
│ ├── vite.config.js
│ ├── src/
│ │ ├── main.jsx
│ │ ├── App.jsx
│ │ ├── components/
│ │ │ └── ProtectedRoute.jsx
│ │ ├── pages/
│ │ │ ├── Signup.jsx
│ │ │ ├── Login.jsx
│ │ │ └── Home.jsx
│ │ ├── services/
│ │ │ └── api.js # Axios instance
│ │ └── context/
│ │ └── AuthContext.jsx # Manage auth state globally
│ └── public/
│ └── index.html
│
├── README.md
└── .gitignore


## ⚙️ Tech Stack

**Frontend:** React (Vite), Axios, React Router  
**Backend:** Node.js, Express.js, Mongoose, JWT  
**Database:** MongoDB Atlas  
**Styling:** CSS + Modern UI components  

---

## 🧾 Environment Variables

Create a `.env` file inside **backend** folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=supersecretjwtkeychange
NODE_ENV=development

🧠 Make sure `.env` is listed in `.gitignore` so it isn’t uploaded to GitHub.

---

## 🧰 Installation & Run Locally

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/krishdahake/Full-Stack-Project-E-Learning-Website.git
cd Full-Stack-Project-E-Learning-Website

🧠 Testing Flow

Run both frontend and backend.

Go to Signup → create an account.

Login → redirected to Dashboard.

Try Dark/Light toggle.

View Courses and My Learning sections.

Logout → protected routes are blocked.

🎨 UI Overview

Responsive layout with professional design

Dynamic theme toggle (Dark / Light)

Interactive homepage with courses and welcome banner

🧯 Common Fixes

MongoDB not connecting?
→ Check your .env file and whitelist your IP on MongoDB Atlas
.

Blank page on load?
→ Run frontend and backend together and confirm correct API base URL in api.js.

🧑‍💻 Developer
👤 Krish Dahake
   krishdahake3@gmail.com