# DevTrack — Project & Task Management

**A full-stack MERN application for organizing projects and tracking tasks.**

DevTrack is a project and task management workspace developed for the Frigga Cloud Labs Software Developer Intern practical assessment. It helps individuals and small teams organize projects, prioritize tasks, monitor progress, and review productivity through a dashboard.

**Repository:** https://github.com/aayushwentprivate-cmd/DevTrack

## Features

- **Dashboard:** View total projects, total tasks, in-progress tasks, completed tasks, and completion percentage.
- **Project management:** Create and delete projects.
- **Task management:** Create, update, and delete tasks.
- **Task priorities:** Categorize tasks as low, medium, or high priority.
- **Status tracking:** Track tasks as To do, In progress, or Completed.
- **Due dates:** Assign optional due dates to tasks.
- **Search and filters:** Search tasks and filter by project, status, and priority.
- **Persistent storage:** Store projects and tasks in MongoDB.
- **Error handling:** Provide API error responses and frontend loading, empty, and error states.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 18, Vite, JavaScript, CSS, Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| API | REST API, JSON |
| Testing | Node.js test runner and HTTP integration tests |
| Version Control | Git and GitHub |

## Application Architecture

```text
React Frontend (Vite)
       |
       | HTTP Requests
       v
Express.js REST API
       |
       | Routes and Controllers
       v
Mongoose Models
       |
       v
MongoDB Database
```

The frontend is organized into pages, reusable components, and API services. The backend separates routes, controllers, database models, middleware, and configuration.

## Getting Started

### Prerequisites

Install the following before running the application:

- Node.js 18.18 or later
- npm
- MongoDB local installation or MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/aayushwentprivate-cmd/DevTrack.git
cd DevTrack
```

### 2. Configure environment variables

Create a `.env` file inside the `server` directory using the example file:

```bash
cp server/.env.example server/.env
```

On Windows PowerShell, you can also run:

```powershell
Copy-Item server/.env.example server/.env
```

Configure the required values in `server/.env`. For example:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
```

Use your own MongoDB connection string. Do not commit or publish your `.env` file or database credentials.

### 3. Install dependencies

From the project root:

```bash
npm install
npm run install:all
```

### 4. Start the application

```bash
npm run dev
```

The application runs locally at:

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000 |
| API Health Check | http://localhost:5000/api/health |

The health endpoint should return a successful response when the backend is running.

### 5. Build the frontend

```bash
npm run build
```

## API Overview

Base URL:

```text
http://localhost:5000/api
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API health |
| GET | `/projects` | Retrieve projects |
| POST | `/projects` | Create a project |
| PATCH | `/projects/:id` | Update a project |
| DELETE | `/projects/:id` | Delete a project |
| GET | `/tasks` | Retrieve tasks |
| POST | `/tasks` | Create a task |
| PATCH | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/tasks/dashboard` | Retrieve dashboard statistics |

The task listing endpoint supports filtering and searching through query parameters such as project, status, priority, and search.

## Testing

Run the backend test suite from the project root:

```bash
npm test
```

Also verify the main application workflows manually:

- [ ] API health check responds successfully.
- [ ] Create a project.
- [ ] Create a task under a project.
- [ ] Change a task's status.
- [ ] Search and filter tasks.
- [ ] Delete a task.
- [ ] Delete a project and verify its associated tasks are removed.
- [ ] Refresh the application and verify data persistence.
- [ ] Check the frontend's behavior when the API is unavailable.

Only mark tests as completed after personally verifying them.

## Screenshots

Add genuine screenshots of the running application in `docs/screenshots/` and include them here.

Suggested screenshots:

| Screenshot | What it demonstrates |
|---|---|
| `dashboard.png` | Dashboard and project/task statistics |
| `projects.png` | Project management |
| `task-management.png` | Task cards, priorities, and status tracking |
| `create-task.png` | Task creation form |

Example Markdown:

```markdown
![DevTrack Dashboard](docs/screenshots/dashboard.png)
```

## Code0 Development Experience

The practical assessment requires the use of the Code0 VS Code extension.

Document **3–5 genuine activities** performed with Code0. For each activity, record:

1. The prompt or task given to Code0.
2. The files or areas it reviewed or modified.
3. Whether its suggestion was accepted, changed, or rejected.
4. How the result was independently verified.

Do not claim that Code0 modified files or completed tests unless that actually happened. Include a short reflection on what you learned from using the tool.

## Limitations and Future Improvements

Potential improvements for a future version include:

- User authentication and role-based access.
- Pagination for large task lists.
- Automated frontend end-to-end tests.
- Dedicated project editing forms.
- Task activity history and notifications.
- Deployment with production environment configuration.

## Security Notes

- Database credentials are stored in environment variables.
- `.env` files and `node_modules` should not be committed.
- Configure MongoDB network access carefully.
- Use separate production credentials and environment variables when deploying.

## Author

**Ayush Joshi**

GitHub: https://github.com/aayushwentprivate-cmd

---

Developed as part of the **Frigga Cloud Labs Software Developer Intern Practical Assessment**.
