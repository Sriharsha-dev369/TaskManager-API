# TaskManager Documentation

## Overview
The `TaskManager` project is a backend application designed to manage tasks and user authentication. It is built using the Model-View-Controller (MVC) design pattern and includes middleware for handling authentication and authorization. The application supports features like task creation, updates, deletion, and user management.

---

## Workflow

### 1. User Authentication
- **Registration**: Users can register by providing their details. The password is hashed before being stored in the database.
- **Login**: Users log in with their credentials to receive a JSON Web Token (JWT) for authentication.
- **Token Verification**: Middleware verifies the JWT for protected routes, ensuring only authenticated users can access them.

### 2. Task Management
- **Create Task**: Authenticated users can create tasks by providing details like title, description, priority, and deadline.
- **Fetch Tasks**: Users can fetch tasks they have created. Tasks are filtered to exclude soft-deleted ones.
- **Update Task**: Users can update their tasks by providing the task ID and the fields to update.
- **Delete Task**: Users can soft-delete tasks by marking them as deleted. Hard deletion is avoided to retain data integrity.

### 3. Authorization
- **Owner Authorization**: Middleware ensures that only the owner of a task can update or delete it.
- **Role-Based Access**: (Future Improvement) Implement role-based access control for admin and user roles.

---

## Features

### Authentication
- **JWT-Based Authentication**: Secure token-based authentication for user sessions.
- **Password Hashing**: User passwords are hashed using `bcrypt` to ensure security.

### Task Management
- **CRUD Operations**:
  - Create tasks with details like title, description, priority, and deadline.
  - Fetch tasks created by the user.
  - Update task details.
  - Soft-delete tasks to retain data integrity.
- **Soft Deletion**: Tasks are marked as deleted instead of being permanently removed.
- **Task Ownership**: Only the creator of a task can modify or delete it.

### Middleware
- **Authentication Middleware**: Verifies JWT tokens and attaches user information to the request object.
- **Authorization Middleware**: Ensures only authorized users can access or modify resources.

### Error Handling
- **Centralized Error Handling**: Middleware to catch and handle errors globally.
- **Custom Error Messages**: Provides meaningful error messages for different scenarios (e.g., invalid token, unauthorized access).

### Security Measures
- **Environment Variables**: Sensitive data like JWT secrets and database credentials are stored in environment variables.
- **Input Validation**: Validates user input to prevent SQL injection and other attacks.
- **Password Hashing**: Ensures user passwords are securely stored.

---

## Folder Structure

### Root Directory
- **`auth.env`**: Environment file containing sensitive authentication-related configurations.
- **`package.json`**: Contains metadata about the project, including dependencies and scripts.

### `src/` Directory
The main source code for the application resides in this directory.

#### `app.js`
- The entry point of the application.
- Configures middleware, routes, and starts the server.

#### `config/`
- **`db.js`**: Handles database connection setup.

#### `controller/`
- **`authController.js`**: Manages user authentication logic, such as login and registration.
- **`taskController.js`**: Handles task-related operations, such as creating, updating, and deleting tasks.

#### `middleware/`
- **`auth.js`**: Middleware for verifying user authentication and protecting routes.
- **`errorHandler.js`**: Middleware for handling application errors and sending appropriate responses.

#### `models/`
- **`task.js`**: Defines the schema and model for tasks in the database.
  - Fields: `title`, `description`, `priority`, `deadline`, `status`, `createdBy`, `isDeleted`.
- **`user.js`**: Defines the schema and model for users in the database.
  - Fields: `name`, `email`, `password`, `createdAt`.

#### `routes/`
- **`authRoutes.js`**: Defines routes related to user authentication, such as login and registration endpoints.
- **`taskRoutes.js`**: Defines routes for task management, such as creating, updating, and deleting tasks.

#### `view/`
- **`register.ejs`**: A view template for user registration.

---

## API Routes

### Authentication Routes (`authRoutes.js`)
1. **POST `/auth/register`**: Handles user registration.
2. **POST `/auth/login`**: Handles user login.
3. **GET `/profile`**: Retrieves the user's profile. Requires authentication middleware.

### Task Routes (`taskRoutes.js`)
1. **POST `/tasks`**: Creates a task for a user.
   - **Request Body**:
     ```json
     {
       "title": "Task Title",
       "description": "Task Description",
       "priority": "high",
       "deadline": "2025-06-20"
     }
     ```
2. **GET `/tasks`**: Fetches tasks created by the authenticated user.
3. **PATCH `/tasks/:id`**: Updates a task by ID. Requires owner authorization.
   - **Request Body**:
     ```json
     {
       "title": "Updated Task Title",
       "priority": "medium"
     }
     ```
4. **DELETE `/tasks/:id`**: Soft-deletes a task by ID. Requires owner authorization.

---

## How to Run
1. Clone the repository.
2. Install dependencies using `npm install`.
3. Set up the environment variables in `auth.env`.
4. Start the application using `npm start`.

---

## Deployment
1. Set up a production database (e.g., MongoDB Atlas).
2. Configure environment variables for production.
3. Use a process manager like `PM2` to run the application.
4. Set up a reverse proxy (e.g., Nginx) for better performance and security.

---

## Future Improvements
- Add unit and integration tests.
- Implement role-based access control.
- Enhance error logging and monitoring.
- Add support for task categories and tags.
- Implement a notification system for task deadlines.

---

This documentation provides an overview of the current state of the `TaskManager` folder and its subdirectories. For further details, refer to the respective files.
