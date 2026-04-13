# 📚 MERN Stack Bookstore Application

A full‑stack bookstore application built with the **MERN stack (MongoDB, Express.js, React, Node.js)**.  
This project demonstrates complete **CRUD functionality**, RESTful API integration, and a responsive React frontend.  
It is designed as a portfolio showcase to highlight full‑stack development skills.

---

## 🛠️ Tech Stack

- **Frontend:** React, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose
- **Tools:** Concurrently, Cross‑Env, Git/GitHub, Postman

---

## 🚀 Scripts (from package.json)

### Development

Runs both backend and frontend servers concurrently:

```bash
npm run dev
```

### Build

Installs dependencies for root, frontend, and backend, then builds the frontend:

```bash
npm run build
```

### Start (Production)

Sets environment to production and starts the backend server:

```bash
npm run start
```

---

## ⚡ Quick Start

Clone the repo, install dependencies, and run in development mode:

```bash
git clone https://github.com/Rushikesh-tetwar/MERN-Stack-Bookstore-Application.git (github.com in Bing)
cd MERN-Stack-Bookstore-Application
npm install
npm install --prefix frontend
npm install --prefix backend
npm run dev
```

---

## 🔧 Environment Variables

This project can run without a `.env` file because safe defaults are provided in the backend code:

- **PORT** → defaults to `5000`
- **MONGO_URI** → defaults to `mongodb://localhost:27017/bookstore`

### Optional Setup

If you want to customize values, create a `.env` file inside the **backend** folder:

PORT=5000  
MONGO_URI=your-mongodb-uri

---

## 📂 Project Structure

MERN-Stack-Bookstore-Application/
│
├── backend/ # Express.js + Node.js server
├── frontend/ # React application
├── package.json # Root scripts and dependencies
└── README.md # Project documentation

---

## 📄 License

This project is intended as a **portfolio showcase** to demonstrate full‑stack development skills with the MERN stack.  
You are welcome to view, fork, and explore the code for learning purposes.  
However, it is not licensed for commercial use or redistribution without permission.

© 2026 Rushikesh. All rights reserved.
