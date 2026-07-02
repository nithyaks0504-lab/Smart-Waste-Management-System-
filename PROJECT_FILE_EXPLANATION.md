# Smart Waste Collection Management System - File Explanation

This project is a full-stack web application for managing smart waste pickup requests. It has two main parts:

- `frontend`: React application used by users and admins
- `backend`: Node.js and Express API connected to MySQL

## Main Project Folder

Path:

```text
TASK/TASK
```

Important files:

```text
package.json
README.md
backend/
frontend/
```

The root `package.json` contains scripts for running both frontend and backend together.

Common command:

```bash
npm run dev
```

This starts:

- Backend API on `http://localhost:5000`
- Frontend app on `http://localhost:5173`

## Backend

Path:

```text
backend/
```

The backend is built with Node.js, Express.js, MySQL, JWT, bcrypt, and Zod.

It is responsible for:

- User registration
- User login
- Admin login
- Pickup request APIs
- Category management
- Admin reports
- Database communication

### backend/.env

This file stores private backend configuration.

Example:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
JWT_SECRET=replace_this_with_a_long_random_secret
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=smart_waste_db
```

Purpose:

- `PORT`: backend running port
- `CLIENT_URL`: frontend URL allowed by CORS
- `JWT_SECRET`: secret key for login tokens
- `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`: MySQL database connection details

### backend/src/server.js

This is the main backend file.

It:

- Creates the Express app
- Enables security middleware using `helmet`
- Enables CORS for the frontend
- Enables JSON request body parsing
- Registers all API routes
- Starts the backend server

Main API route groups:

```text
/api/auth
/api/categories
/api/pickups
/api/admin
```

### backend/src/config/db.js

This file connects the backend to MySQL.

It uses values from `.env` and creates a MySQL connection pool.

It exports a helper function:

```js
query(sql, params)
```

Controllers use this function to run database queries.

### backend/src/controllers/authController.js

This file handles authentication.

Important functions:

- `register`: creates a new user
- `login`: verifies email and password
- `me`: returns the logged-in user

It uses:

- `bcryptjs` to hash and compare passwords
- `jsonwebtoken` to create JWT login tokens
- MySQL queries to check users

### backend/src/routes/authRoutes.js

This file defines authentication routes.

Routes:

```text
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
```

### backend/src/middleware/auth.js

This file protects private routes.

It checks the JWT token from the request header:

```text
Authorization: Bearer token
```

If the token is valid, the user can access protected pages and APIs.

### backend/src/controllers/pickupController.js

This file handles pickup request features.

It allows users to:

- Create pickup requests
- View their own requests
- View pickup dashboard statistics

### backend/src/controllers/adminController.js

This file handles admin features.

It allows admins to:

- View dashboard statistics
- View users
- View pickup requests
- Update pickup status
- Delete pickup requests
- View reports

### backend/src/controllers/categoryController.js

This file handles waste categories.

It supports:

- Listing categories
- Creating categories
- Updating categories
- Deleting categories

### backend/src/validators/schemas.js

This file validates incoming request data using Zod.

It validates:

- Register form
- Login form
- Pickup request form
- Category form
- Pickup status update

Validation helps stop invalid data before it reaches the database.

### backend/src/seed.js

This file inserts default data into the database.

It creates:

- Default admin user
- Default demo user
- Default waste categories

Default admin:

```text
Email: admin@smartwaste.com
Password: Admin@123
```

Default user:

```text
Email: user@smartwaste.com
Password: User@123
```

## Frontend

Path:

```text
frontend/
```

The frontend is built with React, Vite, React Router, Axios, and Lucide React icons.

It is responsible for:

- Login page
- Register page
- User dashboard
- Admin dashboard
- Pickup request form
- Request history
- Admin management pages

### frontend/src/main.jsx

This is the main frontend entry file.

It renders the React app into the browser.

It wraps the app with:

- `BrowserRouter` for routing
- `AuthProvider` for login state

### frontend/src/App.jsx

This file defines all frontend routes.

Main routes:

```text
/login
/register
/dashboard
/dashboard/request
/dashboard/requests
/admin
/admin/users
/admin/categories
/admin/pickups
/admin/reports
```

It also has protected route logic.

Normal users can access:

```text
/dashboard
```

Admins can access:

```text
/admin
```

### frontend/src/api/http.js

This file creates the Axios API client.

Default API base URL:

```js
http://localhost:5000/api
```

It also attaches the login token automatically to backend requests.

### frontend/src/state/AuthContext.jsx

This file manages authentication state.

It stores:

- Current user
- JWT token
- Login function
- Register function
- Logout function

It saves login data in browser `localStorage`.

### frontend/src/pages/auth/Login.jsx

This is the login page.

It:

- Takes email and password
- Calls `/api/auth/login`
- Saves user and token
- Redirects admin to `/admin`
- Redirects normal user to `/dashboard`

### frontend/src/pages/auth/Register.jsx

This is the registration page.

It:

- Takes user details
- Calls `/api/auth/register`
- Creates a new account
- Logs in the user after registration

### frontend/src/pages/user/UserDashboard.jsx

This is the user dashboard.

It shows:

- Total pickup requests
- Pending requests
- Completed requests
- Button to request a new pickup

### frontend/src/pages/user/RequestPickup.jsx

This page allows users to create a pickup request.

The form includes:

- Full name
- Mobile number
- Address
- Waste category
- Approximate weight
- Preferred pickup date
- Description

### frontend/src/pages/user/MyRequests.jsx

This page shows the logged-in user's pickup request history.

It displays request status such as:

- Pending
- InProgress
- Completed
- Cancelled

### frontend/src/pages/admin/AdminDashboard.jsx

This is the admin dashboard.

It shows:

- Total users
- Total pickup requests
- Pending requests
- Completed requests

### frontend/src/pages/admin/AdminUsers.jsx

This page shows all registered users to the admin.

### frontend/src/pages/admin/AdminCategories.jsx

This page allows admin to manage waste categories.

Admin can:

- Add category
- Edit category
- Delete category
- Enable or disable category

### frontend/src/pages/admin/AdminPickups.jsx

This page allows admin to manage pickup requests.

Admin can:

- View all pickup requests
- Update request status
- Delete request

### frontend/src/pages/admin/AdminReports.jsx

This page shows report data for pickup requests and categories.

### frontend/src/layouts/AdminLayout.jsx

This file defines the admin page layout.

It includes:

- Admin sidebar
- Admin navigation links
- Logout button
- Page content area

### frontend/src/layouts/UserLayout.jsx

This file defines the user page layout.

It includes:

- User sidebar
- User navigation links
- Logout button
- Page content area

### frontend/src/components/StatCard.jsx

Reusable card component used in dashboards.

It shows:

- Icon
- Label
- Value

### frontend/src/components/StatusBadge.jsx

Reusable status label component.

It displays pickup status with different styling.

### frontend/src/components/EmptyState.jsx

Reusable component shown when there is no data to display.

### frontend/src/styles.css

This file contains the styling for the whole frontend.

It controls:

- Login and register page design
- Sidebar design
- Dashboard cards
- Forms
- Tables
- Buttons
- Mobile responsive layout

## Application Flow

1. User opens the frontend at:

```text
http://localhost:5173
```

2. User logs in from the login page.

3. Frontend sends login data to:

```text
POST http://localhost:5000/api/auth/login
```

4. Backend checks the user in MySQL.

5. Backend compares the password using bcrypt.

6. If login is correct, backend returns:

```text
user data
JWT token
```

7. Frontend saves the token in `localStorage`.

8. User is redirected:

- Admin goes to `/admin`
- Normal user goes to `/dashboard`

9. Future protected requests include the token in the request header.

## Summary

The frontend provides the user interface.

The backend provides the API and database logic.

MySQL stores the application data.

JWT is used for secure login sessions.

React Router controls frontend page navigation.

Axios connects the frontend to the backend API.
