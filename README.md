# SaaS Taskify - Premium Task Management Platform

A high-performance SaaS Task Management Platform built with the **MERN Stack** (MongoDB, Express, React, Node.js). Featuring a premium glassmorphic UI, real-time analytics, and secure role-based access control.

## 🚀 Key Features
*   **Secure Authentication**: JWT-based login/register with password hashing (Bcrypt).
*   **Role-Based Access Control (RBAC)**: Distinct permissions for Admins and Standard Users.
*   **Dynamic Task Management**: Create, assign, track, and update tasks with real-time status and priority management.
*   **Premium Analytics Dashboard**: Visualized data using Chart.js with progress rings and distribution bars.
*   **Modern UI/UX**: Built with Vanilla CSS, advanced Glassmorphism, and `Plus Jakarta Sans` typography.
*   **Optimized Performance**: MongoDB indexing for high-speed query execution.

## 🛠️ Tech Stack
*   **Frontend**: React (Vite), Lucide-React, Chart.js, Axios.
*   **Backend**: Node.js, Express, Mongoose, JSONWebToken.
*   **Database**: MongoDB.

## 📦 Installation & Setup

### Prerequisites
*   Node.js installed.
*   MongoDB running locally or a MongoDB Atlas URI.

### Step 1: Clone the repository
```bash
git clone <your-repo-url>
cd saas-task-management-platform
```

### Step 2: Backend Setup
1. Navigate to the backend folder: `cd backend`
2. Install dependencies: `npm install`
3. Create a `.env` file and add:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   NODE_ENV=development
   ```
4. Start the server: `npm start`

### Step 3: Frontend Setup
1. Navigate to the frontend folder: `cd frontend`
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
