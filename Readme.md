# 🎬 Video Sharing Platform Backend

This is a **Node.js + Express + MongoDB** backend project for a video-sharing platform. It includes features like **user authentication (JWT)**, **file uploads (multer)**, and **secure password handling (bcrypt)**.

-------------------------------------------------------------------

## 🚀 Features

* User Registration & Login with JWT Authentication
* Secure Password Hashing using **bcryptjs**
* Access & Refresh Token Authentication
* User Profile Management (Avatar & Cover Image)
* Change Password & Update Account Details
* Fetch Current User & Watch History
* File Upload Handling using **multer**
* Middleware-based Authentication & Error Handling

-------------------------------------------------------------------

## 📂 Project Structure

```
📦 project-root
├── 📂 controllers        # Business logic (User, Video, etc.)
├── 📂 middlewares        # Custom middlewares (auth, multer, etc.)
├── 📂 models             # Mongoose models
├── 📂 routes             # API routes
├── 📂 utils              # Helper functions (asyncHandler, ApiError, etc.)
├── 📂 public/temp        # Temporary uploaded files (ignored in git)
├── .env                  # Environment variables (ignored in git)
├── .gitignore            # Git ignore configuration
├── package.json          # Dependencies & scripts
└── server.js             # Entry point
```

-------------------------------------------------------------------

## ⚙️ Environment Variables

Create a `.env` file in the root folder with the following variables:

```env
# Application
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/mydb

# JWT Secrets
ACCESS_TOKEN_SECRET=youraccesstokensecret
ACCESS_TOKEN_EXPIRY=15m
REFRESH_TOKEN_SECRET=yourrefreshtokensecret
REFRESH_TOKEN_EXPIRY=7d

# File Uploads
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

-------------------------------------------------------------------

## 📌 API Routes

### 🔑 Auth Routes

* `POST /api/v1/users/register` → Register a new user (with avatar & cover image)
* `POST /api/v1/users/login` → Login user
* `POST /api/v1/users/logout` → Logout user (requires JWT)
* `POST /api/v1/users/refresh-token` → Refresh access token
* `POST /api/v1/users/change-password` → Change current password
* `GET /api/v1/users/current-user` → Get logged-in user details

### 👤 User Routes

* `PATCH /api/v1/users/update-account` → Update account details
* `PATCH /api/v1/users/avatar` → Update user avatar
* `PATCH /api/v1/users/cover-image` → Update cover image
* `GET /api/v1/users/c/:username` → Get user channel profile
* `GET /api/v1/users/history` → Get watch history

-------------------------------------------------------------------

## 📦 Installation & Setup

1. Clone the repository

   ```bash
   git clone https://github.com/your-repo.git
   cd project-root
   ```

2. Install dependencies

   ```bash
   npm install
   ```

3. Create `.env` file and add environment variables

4. Start development server

   ```bash
   npm run dev
   ```

5. Server will run on: `http://localhost:5000`

-------------------------------------------------------------------

## 📝 .gitignore

Your project already includes a `.gitignore` file to keep unnecessary files out of git:

```
# Dependencies
node_modules/

# Environment Variables
.env

# Temporary Uploads
public/temp/
```

-------------------------------------------------------------------

## 🛠️ Tech Stack

* **Node.js** + **Express.js** → Backend Framework
* **MongoDB + Mongoose** → Database & ODM
* **JWT (jsonwebtoken)** → Authentication
* **bcryptjs** → Password hashing
* **multer** → File upload handling
* **Cloudinary** → Image storage (optional)

-------------------------------------------------------------------

## 📖 License

This project is licensed under the **MIT License**. You are free to use and modify it.

-------------------------------------------------------------------