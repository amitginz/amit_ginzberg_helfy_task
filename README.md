# Task Manager App

## Backend Setup
1. cd task-manager/backend
2. npm install
3. npm start (runs on port 4000)

## Frontend Setup
1. cd task-manager/frontend
2. npm install
3. npm start (runs on port 3000)

## API Endpoints
- GET /api/tasks
- POST /api/tasks
- PUT /api/tasks/:id
- DELETE /api/tasks/:id
- PATCH /api/tasks/:id/toggle

## Design Decisions
- Tasks are stored in memory, so they reset when the server restarts.
- The carousel shows 3 tasks at a time, without external libraries.

## Not Finished
- Filter by status
- Delete confirmation
- Priority colors and mobile layout
- Auto scroll

## Time Spent
- Backend: 100 minutes
- Frontend: 140 minutes