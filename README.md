# 📝 Task Manager – MERN Stack Application

> A full-stack Task Management Application developed using MongoDB, Express.js, React.js, and Node.js. It allows users to create, view, update, delete, and organize tasks while tracking completed and pending tasks.

**Objective:** Develop a full-stack Task Manager application using the MERN Stack and implement database integration, REST APIs, CRUD operations, and task status tracking.

---

## 📑 Table of Contents

- [Project Overview](#-project-overview)
- [Objectives](#-objectives)
- [Practical Tasks](#-practical-tasks)
- [Architecture Overview](#-architecture-overview)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Task Database Model](#-task-database-model)
- [Core Features](#-core-features)
- [CRUD Operations](#-crud-operations)
- [Task Status Management](#-task-status-management)
- [Progress Tracking](#-progress-tracking)
- [API Endpoints](#-api-endpoints)
- [Backend Architecture](#-backend-architecture)
- [Frontend Architecture](#-frontend-architecture)
- [Application Workflow](#-application-workflow)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Environment Configuration](#-environment-configuration)
- [Running the Application](#-running-the-application)
- [API Testing](#-api-testing)
- [Key Features](#-key-features)
- [Concepts Covered](#-concepts-covered)
- [Learning Outcomes](#-learning-outcomes)
- [Practical Checklist](#-practical-checklist)
- [Future Enhancements](#-future-enhancements)
- [Conclusion](#-conclusion)
- [Author](#-author)

---

## 📌 Project Overview

The **Task Manager** is a full-stack web application designed to help users organize and manage their daily tasks.

It provides a React-based frontend connected to a Node.js and Express.js backend. MongoDB is used to store task information, while Mongoose handles database operations.

The application provides functionality to:

- Create new tasks.
- View all tasks.
- Update existing tasks.
- Delete tasks.
- View pending tasks.
- View completed tasks.
- Track task completion statistics.
- Monitor overall task progress.

The frontend communicates with the backend through REST APIs, and task records are stored persistently in MongoDB.

---

## 🎯 Objectives

The main objectives of this project are:

- Develop a full-stack application using the MERN Stack.
- Connect MongoDB with the backend using Mongoose.
- Implement REST APIs for task management.
- Perform CRUD operations on task records.
- Separate pending and completed tasks.
- Calculate task completion statistics.
- Build a React-based user interface.
- Understand frontend-backend-database communication.

---

## 📝 Practical Tasks

- [x] Create a React frontend.
- [x] Configure Node.js and Express.js backend.
- [x] Connect MongoDB using Mongoose.
- [x] Create a Task Schema and Model.
- [x] Implement Create Task API.
- [x] Implement Get All Tasks API.
- [x] Implement Update Task API.
- [x] Implement Delete Task API.
- [x] Implement Pending Tasks API.
- [x] Implement Completed Tasks API.
- [x] Calculate task completion progress.
- [x] Connect frontend with backend APIs.
- [x] Implement a backend health-check endpoint.

---

## 🏗️ Architecture Overview

The application follows a three-layer architecture.

```text
                  ┌──────────────────────┐
                  │    React Frontend    │
                  │                      │
                  │     Task List        │
                  │     Create Task      │
                  │     Update Task      │
                  │     Delete Task      │
                  └──────────┬───────────┘
                             │
                          REST API
                             │
                             ▼
                  ┌──────────────────────┐
                  │     Express.js       │
                  │      Backend         │
                  └──────────┬───────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │    Task Controller   │
                  └──────────┬───────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │    Mongoose Model    │
                  │        Task          │
                  └──────────┬───────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │       MongoDB        │
                  │       Database       │
                  └──────────────────────┘
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| MongoDB | Stores task records |
| Express.js | Backend web framework |
| React.js | Frontend user interface |
| Node.js | Backend JavaScript runtime |
| Mongoose | MongoDB object modeling |
| JavaScript | Application programming |
| Tailwind CSS | Frontend styling |
| Axios | HTTP communication with backend |
| React Hot Toast | Notification messages |
| Vite | Frontend development and build tool |
| npm | Package management |

### Understanding MERN Stack

- **M – MongoDB:** Stores task information.
- **E – Express.js:** Handles backend routes and API requests.
- **R – React.js:** Builds the frontend interface.
- **N – Node.js:** Runs the backend application.

---

## 📁 Project Structure

The repository is organized into separate frontend and backend applications.

```text
Task-Manager/
│
├── backend/
│   │
│   ├── controllers/
│   │   └── taskController.js
│   │
│   ├── models/
│   │   └── Task.js
│   │
│   ├── routes/
│   │   └── taskRoute.js
│   │
│   ├── index.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   └── TaskList.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── Task.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
└── .gitignore
```

*Note: This is a simplified representation of the main application files; additional styling and supporting files may exist in the repository.*

### Folder Responsibilities

| File / Folder | Description |
|---|---|
| `backend/controllers/` | Contains task management logic |
| `taskController.js` | Handles task creation, retrieval, updates, deletion, and statistics |
| `backend/models/` | Contains MongoDB models |
| `Task.js` | Defines the task schema |
| `backend/routes/` | Defines task API endpoints |
| `taskRoute.js` | Maps API routes to controller functions |
| `backend/index.js` | Configures Express and connects MongoDB |
| `backend/.env` | Stores backend environment variables |
| `frontend/src/components/` | Contains frontend components |
| `Header.jsx` | Header component |
| `TaskList.jsx` | Task list component |
| `Task.jsx` | Main task interface |
| `App.jsx` | Main React application component |
| `main.jsx` | React application entry point |

---

## 🗄️ Task Database Model

The application uses MongoDB to store task records.

The Mongoose model defines the structure of each task.

### Task Schema

File: `backend/models/Task.js`

```javascript
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            default: "",
        },

        completed: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    }
);

export default mongoose.model("Task", taskSchema);
```

### Schema Fields

| Field | Data Type | Description |
|---|---|---|
| `_id` | ObjectId | Unique task identifier |
| `title` | String | Task title (required) |
| `description` | String | Task description |
| `completed` | Boolean | Task completion status |
| `createdAt` | Date | Task creation timestamp |
| `updatedAt` | Date | Last update timestamp |

The `timestamps: true` option automatically maintains the creation and update timestamps.

### Example Task Document

```json
{
    "_id": "65a123456789abcdef123456",
    "title": "Complete Web Development Practical",
    "description": "Finish the MERN Stack assignment",
    "completed": false,
    "createdAt": "2026-11-30T08:00:00.000Z",
    "updatedAt": "2026-11-30T08:00:00.000Z"
}
```

---

## ✨ Core Features

### 1. Create Task

Users can create new tasks by providing a task title and an optional description.

- Enter task title.
- Enter task description.
- Submit the task.
- Store the task in MongoDB.

The title is required.

### 2. View All Tasks

Retrieve all task records from MongoDB and display them in the frontend.

The API also returns:

- Total task count.
- Completed task count.
- Pending task count.
- Completion progress.
- Complete task list.
- Completed task list.
- Pending task list.

### 3. Update Task

Modify an existing task using its MongoDB document ID.

The update endpoint supports partial updates through the PATCH HTTP method.

### 4. Delete Task

Delete a task using its unique MongoDB document ID.

### 5. View Pending Tasks

Retrieve tasks whose `completed` value is `false`.

### 6. View Completed Tasks

Retrieve tasks whose `completed` value is `true`.

---

## 🔄 CRUD Operations

CRUD represents the four fundamental database operations.

| Operation | HTTP Method | Description |
|---|---|---|
| Create | POST | Create a new task |
| Read | GET | Retrieve task records |
| Update | PATCH | Modify an existing task |
| Delete | DELETE | Remove a task |

### 1. Create Task

**Endpoint:**

```http
POST /api/task
```

Example request:

```json
{
    "title": "Learn React",
    "description": "Practice React components and hooks"
}
```

The backend:

1. Receives task information.
2. Creates a new Task model instance.
3. Checks whether the title is provided.
4. Saves the task in MongoDB.
5. Returns the created task.

### 2. Get All Tasks

**Endpoint:**

```http
GET /api/tasks
```

Returns all task records along with completion statistics.

### 3. Update Task

**Endpoint:**

```http
PATCH /api/task/patch/:id
```

Example request:

```json
{
    "completed": true
}
```

The backend identifies the task using its ID and updates the supplied fields.

### 4. Delete Task

**Endpoint:**

```http
DELETE /api/task/delete/:id
```

The backend finds the task by ID and deletes the corresponding document from MongoDB.

---

## 📊 Task Status Management

The application separates tasks into two categories.

### Pending Tasks

Tasks that are not yet completed.

```json
{
    "title": "Prepare Project Report",
    "completed": false
}
```

### Completed Tasks

Tasks that have been marked as completed.

```json
{
    "title": "Complete Assignment",
    "completed": true
}
```

The backend uses MongoDB queries to retrieve tasks based on their completion status.

---

## 📈 Progress Tracking

The Get All Tasks API calculates task statistics.

The completion percentage is calculated using:

\[
\text{Progress} =
\frac{\text{Completed Tasks}}{\text{Total Tasks}}
\times 100
\]

For example:

| Statistic | Count |
|---|---:|
| Total Tasks | 10 |
| Completed Tasks | 6 |
| Pending Tasks | 4 |
| Progress | 60% |

*Note: The current controller calculates progress using the number of completed tasks divided by total tasks. When there are no tasks, the calculation needs a zero-task guard to avoid a `NaN` result.*

---

## 🌐 API Endpoints

All task routes use the `/api` prefix.

**Base URL:** 

```text
http://localhost:5000
```

The actual port is controlled by the backend `PORT` environment variable.

### Task APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/task` | Create a task |
| GET | `/api/tasks` | Get all tasks and statistics |
| GET | `/api/pendingTasks` | Get pending tasks |
| GET | `/api/completedTasks` | Get completed tasks |
| PATCH | `/api/task/patch/:id` | Update a task |
| DELETE | `/api/task/delete/:id` | Delete a task |

### Health Check API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend server status |

Example:

```http
GET /api/health
```

Example response:

```json
{
    "status": "OK",
    "message": "Server is running",
    "timestamp": "2026-11-30T08:00:00.000Z"
}
```

---

## ⚙️ Backend Architecture

The backend follows a modular structure.

```text
Client Request
      │
      ▼
Express Server
      │
      ▼
Task Routes
      │
      ▼
Task Controller
      │
      ▼
Mongoose Task Model
      │
      ▼
MongoDB Database
      │
      ▼
JSON Response
```

### Backend Responsibilities

**Express Server**

- Initializes the backend application.
- Configures JSON parsing.
- Enables CORS.
- Loads environment variables.
- Connects to MongoDB.
- Registers API routes.

**Task Routes**

Define the available endpoints for task management.

**Task Controller**

Contains the logic for:

- Creating tasks.
- Retrieving all tasks.
- Retrieving pending tasks.
- Retrieving completed tasks.
- Updating tasks.
- Deleting tasks.

**Task Model**

Defines the MongoDB task schema.

---

## ⚛️ Frontend Architecture

The frontend is built using React.js and Vite.

### Main Components

**App.jsx**

The main application component renders the task interface and notification container.

**Task.jsx**

Combines the Header and TaskList components into the main task management interface.

**Header.jsx**

Provides the header section of the application.

**TaskList.jsx**

Handles the task-list interface.

### Frontend Technologies

- React for component-based UI development.
- Axios for HTTP requests.
- Tailwind CSS for styling.
- React Hot Toast for notifications.
- Vite for development and production builds.

---

## 🔄 Application Workflow

```text
                User
                  │
                  ▼
            React Frontend
                  │
                  ▼
            Express Backend
                  │
                  ▼
             Task Routes
                  │
                  ▼
           Task Controller
                  │
                  ▼
             Task Model
                  │
                  ▼
               MongoDB
                  │
          ┌───────┴────────┐
          │                │
          ▼                ▼
     Task Records     Task Statistics
          │                │
          └───────┬────────┘
                  │
                  ▼
             JSON Response
                  │
                  ▼
            React Frontend
                  │
                  ▼
             Updated UI
```

---

## 📋 Prerequisites

Before running the application, install:

- [Node.js](https://nodejs.org/)
- npm
- [MongoDB](https://www.mongodb.com/try/download/community) or MongoDB Atlas
- [Visual Studio Code](https://code.visualstudio.com/)
- [Postman](https://www.postman.com/) (optional, for API testing)

---

## 📥 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/hareshgavit189/Task-Manager.git
```

### 2. Navigate to the Project

```bash
cd Task-Manager
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
```

### 4. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

---

## 🔐 Environment Configuration

Create a `.env` file inside the `backend` folder.

```env
PORT=8000
MONGO_URL=your_mongodb_connection_string
```

For local MongoDB, an example connection string is:

```env
MONGO_URL=mongodb://127.0.0.1:27017/taskManager
```

For MongoDB Atlas, use your Atlas connection URI.

**Important:** Never upload database credentials or private environment variables to GitHub.

---

## 🚀 Running the Application

### Step 1: Start MongoDB

Ensure your MongoDB server is running or your Atlas database is accessible.

### Step 2: Start Backend Server

Open a terminal:

```bash
cd backend
```

Run:

```bash
npm start
```

The backend uses the start script configured in `backend/package.json`.

After successful database connection, the terminal should display:

```text
DB connected successfully.
Server is running on http://localhost:8000
```

### Step 3: Start Frontend

Open another terminal:

```bash
cd frontend
```

Run the Vite development server:

```bash
npm run dev
```

### Step 4: Open Application

Open the frontend URL displayed in the terminal.

The Vite development server commonly uses:

```text
http://localhost:5173
```

---

## 🧪 API Testing

The backend APIs can be tested using Postman.

### Suggested Testing Sequence

| No. | Operation | Method | Endpoint |
|---|---|---|---|
| 1 | Health Check | GET | `/api/health` |
| 2 | Create Task | POST | `/api/task` |
| 3 | Get All Tasks | GET | `/api/tasks` |
| 4 | Get Pending Tasks | GET | `/api/pendingTasks` |
| 5 | Get Completed Tasks | GET | `/api/completedTasks` |
| 6 | Update Task | PATCH | `/api/task/patch/:id` |
| 7 | Delete Task | DELETE | `/api/task/delete/:id` |

### Expected Results

| Test Case | Expected Result |
|---|---|
| Health Check | Returns server status |
| Create Task | Saves a new task |
| Get All Tasks | Returns all tasks and statistics |
| Pending Tasks | Returns incomplete tasks |
| Completed Tasks | Returns completed tasks |
| Update Task | Updates the selected task |
| Delete Task | Removes the selected task |

---

## ✨ Key Features

- Create and manage tasks.
- View all available tasks.
- Update task information.
- Delete tasks.
- Separate pending and completed tasks.
- Calculate task completion percentage.
- Display task statistics through the backend response.
- Store task information in MongoDB.
- React-based frontend interface.
- REST API integration.
- Backend health-check endpoint.
- Toast notifications.

---

## 🧠 Concepts Covered

### 1. MongoDB

Understanding how to store and retrieve task records in a NoSQL database.

### 2. Mongoose

Creating schemas and models to interact with MongoDB.

### 3. Node.js

Running JavaScript on the server side.

### 4. Express.js

Creating REST API routes and handling HTTP requests.

### 5. React.js

Building component-based user interfaces.

### 6. Axios

Sending HTTP requests from the frontend to the backend.

### 7. CRUD Operations

Understanding the four fundamental operations:

```text
Create
  ↓
Read
  ↓
Update
  ↓
Delete
```

### 8. Task Status Management

Managing completed and pending tasks using Boolean values.

### 9. REST API

Understanding communication between frontend and backend through HTTP methods and JSON responses.

---

## 🎓 Learning Outcomes

After completing this project, students will be able to:

- Understand MERN Stack architecture.
- Build frontend applications using React.
- Develop backend applications using Node.js and Express.js.
- Connect MongoDB with a backend application.
- Create Mongoose schemas and models.
- Implement REST API endpoints.
- Perform CRUD operations.
- Retrieve records using database queries.
- Filter records based on task status.
- Calculate task completion statistics.
- Connect React components with backend APIs.
- Understand client-server-database communication.

---

## ✅ Practical Checklist

### Frontend

- [x] Create React application.
- [x] Configure Vite.
- [x] Create Header component.
- [x] Create TaskList component.
- [x] Configure main App component.
- [x] Integrate Axios.
- [x] Configure notifications.

### Backend

- [x] Initialize Node.js project.
- [x] Configure Express.js.
- [x] Configure CORS.
- [x] Configure body-parser.
- [x] Configure dotenv.
- [x] Create Task controller.
- [x] Create Task model.
- [x] Create Task routes.
- [x] Configure MongoDB connection.

### Database

- [x] Connect MongoDB.
- [x] Define Task Schema.
- [x] Store task records.
- [x] Retrieve task records.
- [x] Update task records.
- [x] Delete task records.

### Task Management

- [x] Create Task.
- [x] Get All Tasks.
- [x] Get Pending Tasks.
- [x] Get Completed Tasks.
- [x] Update Task.
- [x] Delete Task.
- [x] Calculate task progress.

### API

- [x] Create Task API.
- [x] Read Tasks API.
- [x] Update Task API.
- [x] Delete Task API.
- [x] Pending Tasks API.
- [x] Completed Tasks API.
- [x] Health Check API.

---

## 🚀 Future Enhancements

The application can be extended with:

- User registration and login.
- JWT-based authentication.
- Task priority levels.
- Due dates and reminders.
- Task categories.
- Search and filtering.
- Task sorting.
- User-specific task management.
- Pagination.
- Dashboard analytics.
- Improved form validation.
- Responsive UI enhancements.

---

## 📌 Conclusion

The **Task Manager** demonstrates how the MERN Stack can be used to develop a full-stack task management application.

The project integrates React.js, Node.js, Express.js, and MongoDB to provide task creation, retrieval, updating, deletion, and status tracking functionality.

It provides practical experience with database integration, REST API development, CRUD operations, React components, and full-stack application architecture.

```text
React.js
    +
Node.js
    +
Express.js
    +
MongoDB
    =
MERN Stack Task Manager
```

---

## 👨‍💻 Author

**Haresh Gavit**

**Project:** Task Manager – MERN Stack Application

**GitHub:** [hareshgavit189](https://github.com/hareshgavit189)
