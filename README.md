# BlogHub

BlogHub is a full-stack blogging web application developed as part of the Codomax Digital Solutions Internship.

The application allows users to register and log in securely, create blog posts, view their own blogs, edit and delete blog posts, and read individual blog details. The project integrates a Node.js and Express.js backend with MongoDB Atlas for database management.

## Features

### User Authentication
- User Registration
- Secure Password Hashing using bcrypt
- User Login
- JWT-Based Authentication
- Token Verification Middleware
- Protected Dashboard Access
- Secure User Profile Retrieval
- User Logout
- Session Handling

### Blog Management
- Create Blog Posts
- Store Blog Posts in MongoDB
- Retrieve User-Specific Blogs
- Individual Blog Details Page
- Edit Blog Posts
- Delete Blog Posts
- Blog Categories
- Blog Ownership Authorization

### User Interface
- Responsive User Interface
- Login and Registration Pages
- Personalized Dashboard
- Blog Management Interface

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- REST APIs

### Database
- MongoDB Atlas
- Mongoose

### Security
- bcrypt Password Hashing
- JSON Web Token (JWT)
- JWT Authentication Middleware
- Protected API Routes
- User-Specific Blog Authorization
- Input Validation

### Tools
- Git
- GitHub
- Visual Studio Code
- Postman
- MongoDB Atlas

## Project Structure

```text
BlogHub/
│
├── frontend/
│   ├── pages/
│   │   ├── index.html
│   │   ├── login.html
│   │   ├── register.html
│   │   ├── dashboard.html
│   │   ├── create-blog.html
│   │   └── blog-details.html
│   │
│   ├── css/
│   │   └── style.css
│   │
│   └── js/
│       └── script.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   └── Blog.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── blogRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

## Application Flow

### 1. User Registration

```text
Register
   ↓
Backend API
   ↓
Input Validation
   ↓
bcrypt Password Hashing
   ↓
MongoDB Atlas
   ↓
User Account Created
```

### 2. User Login

```text
Login
   ↓
Backend API
   ↓
Credential Verification
   ↓
JWT Token Generation
   ↓
Login Successful
   ↓
Dashboard
```

### 3. Protected Dashboard Access

```text
User Opens Dashboard
   ↓
JWT Token Sent
   ↓
Authentication Middleware
   ↓
Token Verification
   ↓
Access Granted
   ↓
Personalized Dashboard
```

### 4. Blog Management

```text
Create Blog
   ↓
POST /api/blogs
   ↓
JWT Authentication
   ↓
MongoDB Atlas
   ↓
Blog Stored with User ID
```

### 5. Blog Retrieval

```text
Dashboard
   ↓
GET /api/blogs
   ↓
JWT Authentication
   ↓
Fetch Logged-in User's Blogs
   ↓
Blogs Displayed
   ↓
Read More
   ↓
GET /api/blogs/:id
   ↓
Blog Details
```

### 6. Logout

```text
Click Logout
   ↓
Clear Authentication Data
   ↓
Remove Stored JWT Token
   ↓
Redirect to Login Page
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/register` | Register a new user |
| POST | `/api/login` | Authenticate user |
| GET | `/api/profile` | Retrieve logged-in user profile |
| POST | `/api/blogs` | Create a new blog |
| GET | `/api/blogs` | Retrieve logged-in user's blogs |
| GET | `/api/blogs/:id` | Retrieve a single blog |
| PUT | `/api/blogs/:id` | Update an existing blog |
| DELETE | `/api/blogs/:id` | Delete a blog |

## Database

MongoDB Atlas is used as the cloud database.

The application stores the following information:

### Users Collection
- Name
- Email
- Hashed Password
- Created Date
- Updated Date

### Blogs Collection
- Title
- Content
- Category
- Author
- User ID
- Created Date
- Updated Date

Passwords are never stored as plain text. They are hashed using bcrypt before being stored in the database.

Each blog is associated with its owner through a user reference. Authenticated users can manage their own blogs.

## Testing

The backend APIs were tested using Postman.

The following operations were tested:

### Authentication Testing
- User Registration
- User Login
- JWT Token Generation
- Protected Profile API
- Invalid or Missing Token Handling

### Blog Testing
- Blog Creation
- Retrieve User-Specific Blogs
- Retrieve Individual Blog
- Update Blog
- Delete Blog
- Blog Ownership Verification

### Dashboard Testing
- Protected Dashboard Access
- User-Specific Blog Display
- Logout Functionality

## Internship Modules

### Module 5: Authentication & Dashboard

**Key Objectives:**
- Implement secure JWT-based authentication.
- Protect private dashboard routes.
- Display only logged-in user's blogs.
- Implement user profile and logout functionality.

**Implementation:**
- Integrated JWT authentication into the login process.
- Created authentication middleware for token verification.
- Protected private blog API routes.
- Associated blogs with their respective users.
- Implemented user-specific blog retrieval.
- Added secure profile retrieval.
- Implemented logout functionality and client-side session handling.
- Tested authentication and protected APIs using Postman.

## Project Outcome

BlogHub demonstrates the integration of a responsive frontend, RESTful backend APIs, secure password handling, JWT-based authentication, user-specific blog management, and MongoDB database integration into a full-stack web application.

## Internship

Developed as part of the **Codomax Digital Solutions Internship**.

## Author

**Pujitha**

B.Tech CSE – Cyber Security  
Swarnandhra College of Engineering and Technology

## GitHub Repository

[BlogHub – GitHub Repository](https://github.com/pujithanamana999/BlogHub)