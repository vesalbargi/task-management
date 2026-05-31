# Task Management Project

This is a full-stack task management application built with React, Redux Toolkit, Node.js, Express, and MongoDB. The application allows users to manage project tasks, track task history, and provides role-based access control for administrators.

## Features

### Authentication

* JWT-based authentication
* Protected routes
* User login and logout
* Role-based authorization

### Task Management

* Create tasks
* Edit tasks
* Delete tasks (Admin only)
* View all project tasks
* Task status management

### Task Workflow

Tasks follow a predefined workflow:

```text
ToDo → InProgress → InQA → Done
```

Status transitions are validated to ensure the workflow is followed correctly.

### Task History

* Track task changes
* Store previous and new values
* View task history
* Track title, description, and status updates

### User Management

* Create users (Admin only)
* Delete users (Admin only)
* User roles (Admin / User)
* Protected administration panel

## Tech Stack

### Frontend

* React
* Redux Toolkit
* React Router
* Axios
* Bootstrap
* React Icons

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs

## Requirements

* Node.js
* MongoDB
* npm

## Environment Variables

Copy the example environment file and update the values as needed.

```bash
cp .env.example .env
```

Example:

```env
# Server port
PORT=5000

# MongoDB URI
MONGO_URI=your_mongodb_uri

# Admin account
ADMIN_NAME=Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_password
```

## Running the Project

Clone the project

```bash
git clone https://github.com/yourusername/task-management-system.git
```

Navigate to the backend directory

```bash
cd backend
npm install
```

Create the initial administrator account

```bash
npm run create-admin
```

Start the backend server

```bash
npm run dev
```

Open a new terminal and navigate to the frontend directory

```bash
cd frontend
npm install
```

Start the React application

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

## License

This project is licensed under the MIT License.

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
