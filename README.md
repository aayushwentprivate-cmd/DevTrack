# DevTrack — Project & Task Management

A full-stack MERN application for managing projects, organizing tasks, and tracking work progress.

Developed as part of the **Frigga Cloud Labs Software Developer Intern Practical Assessment**.

## Features

- Dashboard with project and task statistics.
- Create and delete projects.
- Create, update, and delete tasks.
- Assign task priorities: Low, Medium, and High.
- Track task status: To Do, In Progress, and Completed.
- Set optional task due dates.
- Search and filter tasks by status, priority, and project.
- MongoDB database for persistent storage.
- Responsive React user interface.
- REST API with validation and error handling.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Icons | Lucide React |
| Version Control | Git, GitHub |

## Project Structure

```text
DevTrack/
├── client/          # React frontend
├── server/          # Express backend
├── docs/            # Project documentation
├── .env.example     # Environment variable template
├── .gitignore
├── package.json
└── README.md
```

## Installation & Setup

### Prerequisites

- Node.js 18.18+
- npm
- MongoDB or MongoDB Atlas

### 1. Clone the repository

```bash
git clone https://github.com/aayushwentprivate-cmd/DevTrack.git
cd DevTrack
```

### 2. Configure environment variables

Create a `.env` file inside the `server` directory using `.env.example`.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
```

Replace the MongoDB URI with your own connection string. Never commit your `.env` file or expose database credentials.

### 3. Install dependencies

```bash
npm install
npm run install:all
```

### 4. Run the application

```bash
npm run dev
```

Open the application:

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- API Health Check: http://localhost:5000/api/health

## Testing

Run the backend test suite:

```bash
npm test
```

Manually verify the following application workflows:

- API health check.
- Project creation and deletion.
- Task creation, updating, and deletion.
- Task status and priority changes.
- Task search and filtering.
- Data persistence after refreshing the application.

## Screenshots

Screenshots of the running application can be added here.

Save screenshots inside `docs/screenshots/` and use the following format:

```markdown
![DevTrack Dashboard](docs/screenshots/dashboard.png)
```

## Code0 Development Experience

Code0 was used during the development process as part of the practical assessment.

The development activity log should document actual prompts, reviewed or modified files, accepted suggestions, and verification results.

## Future Improvements

- User authentication and role-based access.
- Task assignment to team members.
- Notifications and activity history.
- Pagination and advanced reporting.
- Production deployment.

## Security

- Environment variables are used for database configuration.
- `.env` and `node_modules` are excluded from version control.
- Database credentials should never be committed to the repository.

## Author

**Aayush Ravindra Joshi**

GitHub: https://github.com/aayushwentprivate-cmd

---

**DevTrack — Organize projects. Prioritize tasks. Track progress.**
