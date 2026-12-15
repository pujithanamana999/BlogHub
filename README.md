# BlogHub – Full Stack Blogging Web Application

BlogHub is a full-stack blogging web application developed as part of the **Codemax Digital Solutions Internship**.

The application allows users to register, log in securely, create and manage blog posts, view their published blogs, and read individual blog details.

It is built using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB Atlas. JWT-based authentication and password hashing are implemented to provide secure user access and blog ownership management.

## Live Demo

- **Frontend:** https://bloghub-88yz.netlify.app/pages/index.html
- **Backend:** https://bloghub-qxkl.onrender.com
- **GitHub Repository:** https://github.com/pujithanamana999/BlogHub

## Features

### 1. User Authentication
- User Registration
- Secure Password Hashing using bcrypt
- User Login
- JWT-Based Authentication
- Token Verification Middleware
- Protected Dashboard Access
- Secure User Profile Retrieval
- User Logout
- Client-Side Session Handling

### 2. Blog Management
- Create Blog Posts
- Store Blog Posts in MongoDB
- Retrieve User-Specific Blogs
- View Individual Blog Details
- Edit Existing Blog Posts
- Delete Blog Posts
- Blog Categories
- Blog Ownership Authorization

### 3. User Interface
- Home Page
- Login and Registration Pages
- Personalized Dashboard
- Create Blog Interface
- Edit Blog Interface
- Blog Details Page
- Blog Listing Page
- CSS-Based Styling
- Mobile-Friendly Layout

## Technologies Used

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcrypt |
| API | REST APIs |
| Deployment | Netlify, Render |
| Tools | Git, GitHub, VS Code, Postman |

## Project Structure

```text
BlogHub/
│
├── frontend/
│   ├── index.html
│   │
│   ├── css/
│   │   └── style.css
│   │
│   ├── images/
│   │   ├── blog1.jpg
│   │   ├── blog2.jpg
│   │   └── blog3.jpg
│   │
│   ├── js/
│   │   └── script.js
│   │
│   └── pages/
│       ├── index.html
│       ├── login.html
│       ├── register.html
│       ├── dashboard.html
│       ├── create-blog.html
│       ├── edit-blog.html
│       ├── blog-details.html
│       └── blogs.html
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

## Application Workflow

### 1. User Registration

```text
User Registration
       |
       v
Backend API
       |
       v
Input Validation
       |
       v
Password Hashing (bcrypt)
       |
       v
MongoDB Atlas
       |
       v
User Account Created
```

### 2. User Login

```text
User Login
     |
     v
Backend API
     |
     v
Credential Verification
     |
     v
JWT Token Generation
     |
     v
Login Successful
     |
     v
Dashboard
```

### 3. Protected Dashboard Access

```text
User Opens Dashboard
        |
        v
JWT Token Sent
        |
        v
Authentication Middleware
        |
        v
Token Verification
        |
        v
Access Granted
        |
        v
Personalized Dashboard
```

### 4. Blog Creation

```text
Create Blog
     |
     v
POST /api/blogs
     |
     v
JWT Authentication
     |
     v
Blog Data Validation
     |
     v
MongoDB Atlas
     |
     v
Blog Saved with User ID
```

### 5. Blog Retrieval

```text
Dashboard
    |
    v
GET /api/blogs
    |
    v
JWT Authentication
    |
    v
Fetch Logged-in User's Blogs
    |
    v
Display Blogs
    |
    v
Read More
    |
    v
Individual Blog Details
```

### 6. Blog Update and Delete

```text
Select Existing Blog
        |
        v
Verify Blog Ownership
        |
        v
   Update / Delete
        |
        v
MongoDB Atlas
        |
        v
Updated Database
```

### 7. User Logout

```text
Click Logout
     |
     v
Clear Authentication Data
     |
     v
Remove Stored JWT Token
     |
     v
Redirect to Login Page
```

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/api/register` | Register a new user |
| POST | `/api/login` | Authenticate user |
| GET | `/api/profile` | Retrieve logged-in user profile |
| POST | `/api/blogs` | Create a new blog |
| GET | `/api/blogs` | Retrieve logged-in user's blogs |
| GET | `/api/blogs/:id` | Retrieve an individual blog |
| PUT | `/api/blogs/:id` | Update an existing blog |
| DELETE | `/api/blogs/:id` | Delete a blog |

## Database Design

**Database:** MongoDB Atlas

### Users Collection

Stores user account information:

- Name
- Email
- Hashed Password
- Created Date
- Updated Date

### Blogs Collection

Stores blog post information:

- Title
- Content
- Category
- Author
- User ID
- Created Date
- Updated Date

Passwords are hashed using bcrypt before storage. Each blog is associated with its owner through a user reference. Authenticated users can manage their own blog posts.

## Testing

Backend APIs were tested using Postman, and the deployed application was tested through the browser.

### Authentication Testing
- User Registration
- User Login
- JWT Token Generation
- Protected Profile API
- Invalid or Missing Token Handling
- Logout Functionality

### Blog Management Testing
- Blog Creation
- Retrieve User-Specific Blogs
- Retrieve Individual Blog Details
- Blog Update
- Blog Deletion
- Blog Ownership Verification

### Frontend Testing
- Home Page
- Login Page
- Registration Page
- Dashboard
- Read More
- Create Blog
- Edit Blog
- Update Blog
- Delete Blog

## Deployment

The application is deployed using the following platforms:

| Component | Platform |
|---|---|
| Frontend Hosting | Netlify |
| Backend Hosting | Render |
| Cloud Database | MongoDB Atlas |

**Live Application:**  
https://bloghub-88yz.netlify.app/pages/index.html

**Backend Server:**  
https://bloghub-qxkl.onrender.com

## Internship Work

**Organization:** Codemax Digital Solutions

**Project:** BlogHub – Full Stack Blogging Web Application

### Module 5: Authentication & Dashboard

Key implementation tasks:

- Implemented secure JWT-based authentication.
- Integrated password hashing using bcrypt.
- Created authentication middleware for token verification.
- Protected private API routes.
- Associated blog posts with their respective users.
- Implemented user-specific blog retrieval.
- Added secure profile retrieval.
- Implemented logout and client-side session handling.
- Tested authentication and protected APIs using Postman.

### Final Project and Deployment

- Integrated frontend and backend.
- Connected the application to MongoDB Atlas.
- Deployed the backend using Render.
- Deployed the frontend using Netlify.
- Tested the deployed application and its core features.

## Project Outcome

BlogHub demonstrates the practical implementation of full-stack web development concepts, REST API integration, secure user authentication, database management, and CRUD operations.

The project provided hands-on experience in developing, testing, and deploying a complete web application.

## Author

**Pujitha**

B.Tech – CSE (Cyber Security)  
Swarnandhra College of Engineering and Technology

## GitHub Repository

[BlogHub – Full Stack Blogging Web Application](https://github.com/pujithanamana999/BlogHub)

---

**Developed as part of the Codemax Digital Solutions Internship.**