# Smart Waste Collection Management System

A complete full-stack waste pickup management system built with React, Node.js, Express.js, and MySQL.

## Features

- User registration and login
- Admin login and protected admin dashboard
- User dashboard with request statistics
- Waste pickup request form with validation
- User request history
- Admin user management
- Waste category CRUD
- Pickup request details, status updates, and deletion
- Reports dashboard
- Responsive premium UI

## Tech Stack

- Frontend: React, Vite, React Router, Axios, Lucide React
- Backend: Node.js, Express.js, MySQL2, JWT, bcryptjs, Zod
- Database: MySQL

## Project Structure

```text
frontend/     React frontend
backend/      Express backend API and MySQL integration
database/     SQL schema for MySQL Workbench
```

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Create the MySQL database:

Ensure a MySQL database named `smart_waste_db` exists. Create it using MySQL Workbench, the `mysql` CLI, or your preferred migration tool.

3. Configure backend environment:

```bash
copy backend\.env.example backend\.env
```

Update `backend/.env` with your MySQL username and password.

4. Seed default admin, demo user, and waste categories:

```bash
npm run seed
```

5. Start the full project:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend API: `http://localhost:5000/api`

## Default Logins

Admin:

- Email: `admin@smartwaste.com`
- Password: `Admin@123`

Demo user:

- Email: `user@smartwaste.com`
- Password: `User@123`

## Main API Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/pickups/my`
- `POST /api/pickups`
- `GET /api/admin/dashboard`
- `GET /api/admin/users`
- `GET /api/admin/categories`
- `POST /api/admin/categories`
- `PUT /api/admin/categories/:id`
- `DELETE /api/admin/categories/:id`
- `GET /api/admin/pickups`
- `PUT /api/admin/pickups/:id/status`
- `DELETE /api/admin/pickups/:id`
- `GET /api/admin/reports`
