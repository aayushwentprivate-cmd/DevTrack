# DevTrack — Project & Task Management

A full-stack project and task management workspace built for the Frigga Cloud Labs Software Developer Intern practical assessment. DevTrack helps an individual or small team organize projects, prioritize work, track task progress and review a simple productivity dashboard.

> **Important:** This repository is a runnable starter implementation. Before submitting, install and run it locally, verify the flows against your own MongoDB database, capture genuine screenshots, push it to a public GitHub repository, and complete the Code0 activity log with your real usage. Do not claim Code0 actions you did not perform.

## Features

- Dashboard with project count, task totals, completion percentage and status breakdown.
- Create and delete projects; project deletion also removes its tasks.
- Create tasks with description, project, priority and optional due date.
- Update task status inline (To do, In progress, Completed).
- Delete tasks with confirmation.
- Search tasks and filter by project, status and priority.
- MongoDB persistence using Mongoose models and indexes.
- REST API with request validation through Mongoose, centralized JSON errors, CORS, Helmet and rate limiting.
- Responsive React interface with loading, empty, error and success states.

## Technology

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Lucide React, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Quality | Node test runner, HTTP integration tests, ESLint-ready modular structure |

## Architecture

```text
Browser (React + Vite :5173)
       | fetch / REST JSON
       v
Express API (:5000)
  |-- /api/projects  -> Project controller -> Project model
  |-- /api/tasks     -> Task controller    -> Task model
  |-- /api/tasks/dashboard -> aggregation queries
       |
       v
MongoDB database: devtrack
```

The frontend is split into pages, reusable components and an API service. The backend separates database configuration, Mongoose models, route definitions, controllers, async handling and centralized error middleware.

## Prerequisites

- Node.js 20 or later (Node 18.18+ should also work)
- npm
- MongoDB Community Server running locally, or a MongoDB Atlas connection string
- Git (for GitHub submission)

## Installation and run

1. Clone the repository and enter the project directory:

   ```bash
   git clone https://github.com/YOUR_USERNAME/devtrack-mern.git
   cd devtrack-mern
   ```

2. Configure the backend environment:

   ```bash
   cp server/.env.example server/.env
   ```

   Edit `server/.env` and set `MONGODB_URI`. For local MongoDB, the example URI is ready to use. For Atlas, use your own connection string and ensure your IP/network access is configured. Never commit `.env`.

3. Install dependencies:

   ```bash
   npm install
   npm run install:all
   ```

4. Start the API and React development server from the root folder:

   ```bash
   npm run dev
   ```

   - Frontend: http://localhost:5173
   - API: http://localhost:5000
   - Health check: http://localhost:5000/api/health

5. To stop the application, press `Ctrl+C` in the terminal.

### Run separately

```bash
npm run dev --prefix server
npm run dev --prefix client
```

### Production frontend build

```bash
npm run build
```

The generated static frontend is in `client/dist`. Deploy the frontend and backend separately, configure `VITE_API_URL` at frontend build time to the deployed API base URL (including `/api`), and set `CLIENT_URL` on the backend to the deployed frontend origin.

## API reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | API health check |
| GET | `/projects` | List active projects with task counts |
| POST | `/projects` | Create a project (`name`, optional `description`, `color`) |
| PATCH | `/projects/:id` | Update project fields |
| DELETE | `/projects/:id` | Delete project and its tasks |
| GET | `/tasks` | List tasks; optional `project`, `status`, `priority`, `search` query parameters |
| POST | `/tasks` | Create task (`title`, `project`, optional description/status/priority/dueDate) |
| PATCH | `/tasks/:id` | Update task fields |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/tasks/dashboard` | Aggregated dashboard statistics and upcoming tasks |

Successful responses use `{ "success": true, "data": ... }`. Errors use `{ "success": false, "message": "..." }`.

### Example requests

Create a project:

```bash
curl -X POST http://localhost:5000/api/projects \
  -H "Content-Type: application/json" \
  -d '{"name":"Website refresh","description":"Plan the new company website"}'
```

Create a task (replace `PROJECT_ID` with the returned project `_id`):

```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Build landing page","project":"PROJECT_ID","priority":"high"}'
```

## Testing and verification

Run the backend HTTP integration tests:

```bash
npm test
```

The tests cover the API health response and JSON 404 handling. Also complete this manual smoke-test checklist against your running MongoDB instance:

- [ ] Health endpoint returns HTTP 200.
- [ ] Create a project; refresh the page and confirm it persists.
- [ ] Create tasks with different priorities and due dates.
- [ ] Change a task from To do to In progress and Completed.
- [ ] Search by task title and filter by status, priority and project.
- [ ] Delete a task and verify it disappears.
- [ ] Delete a project and verify its tasks are removed.
- [ ] Submit an invalid/unknown API route and confirm a JSON error response.
- [ ] Stop MongoDB/API and confirm the frontend shows a useful connection error.

## Screenshots / demonstration

Capture screenshots from your own running application and add them under `docs/screenshots/` before submission. Suggested captures:

1. `dashboard.png` — dashboard with a few projects and tasks.
2. `task-management.png` — task list with filters and multiple statuses.
3. `create-task.png` — create-task dialog.

A short screen recording (60–90 seconds) can demonstrate creating a project, adding a task, changing its status, filtering and deleting a task. Do not submit mock or generated screenshots as proof of a working application.

## Code0 AI development experience

The assessment specifically requires use of the **Code0 VS Code extension**. Install it from the [Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=frigga.code0), open this repository in VS Code and use it during your own development. The table below is a log template, not a claim that these actions have already been performed. Replace each row with the exact prompt/action you actually used and the checks you personally carried out.

| Activity | What to ask Code0 to help with | What you must independently verify | Outcome to record |
|---|---|---|---|
| 1. Understand architecture | Explain the request flow from React API service to Express route, controller and Mongoose model. | Trace one real request through the files; confirm endpoint and response shape. | Add the actual explanation/changes Code0 provided. |
| 2. API implementation | Review or help implement task creation and status-update endpoints with validation. | Test valid and invalid payloads; inspect MongoDB documents and HTTP status codes. | Record the verified endpoint behavior. |
| 3. Frontend integration | Help connect the task form and task cards to the REST API. | Create a task in the browser, refresh and verify persistence; inspect browser console/network. | Record the actual UI behavior and any fixes. |
| 4. Debugging | Ask Code0 to diagnose a bug you encounter while running the app. | Reproduce before/after; inspect the diff and run the relevant test or manual workflow. | Record the real bug and verified fix. |
| 5. Refactoring/testing | Ask for a review of error handling or test coverage. | Run `npm test`, review changed files and verify behavior manually. | Record tests run and results. |

**Suggested reflection:** Explain one Code0 suggestion you accepted, one suggestion you changed or rejected, and why. Be ready to explain every route, schema, state update and database operation in an interview. Do not invent tool usage or test results.

## Known limitations and next steps

- This assessment version has no authentication or role-based access; it is intended as a single-workspace demo, not a multi-tenant production service.
- Tasks are limited to the first 250 matching records in the API; pagination would be the next scalability improvement.
- No automated browser/E2E test suite is included. Add Playwright or Cypress if time permits.
- Project creation currently uses a simple browser prompt; a dedicated project form would improve UX.
- Add authorization, audit history, pagination, deployment secrets management and stronger integration tests before production use.

## Submission checklist

- [ ] Install and run the app successfully on your machine.
- [ ] Run tests and complete the manual smoke tests.
- [ ] Use Code0 and replace the activity log with truthful details.
- [ ] Capture genuine screenshots or a demo recording.
- [ ] Create a **public** GitHub repository and push the project (excluding `.env` and `node_modules`).
- [ ] Confirm the README clone/setup instructions work from a clean directory.
- [ ] Send the repository URL and optional demo link to the recruiter before the 72-hour deadline.
