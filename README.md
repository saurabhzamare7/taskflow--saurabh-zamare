# TaskFlow

A task management frontend application built with React, TypeScript, and Material UI. Demonstrates user authentication, project management, and task tracking with a mock REST API backend.

## Overview

TaskFlow is a frontend-only project that showcases modern React development practices. It includes:
- User authentication (registration and login)
- Project and task management
- Responsive UI with Material Design
- Dark/light mode theming
- Mock API using json-server

## Running Locally

### Steps to run from git clone to app in browser:

```bash
# 1. Clone the repository
git clone https://github.com/your-name/taskflow
cd taskflow

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# .env is already configured with correct defaults

# 4. Start the application
docker-compose up

# 5. App available at http://localhost:5173
```

The Docker setup automatically handles:
- Building the React app
- Starting the frontend server (port 5173)
- Starting the json-server mock API (port 3001)

No additional manual steps needed.

## Test Credentials

Log in with these credentials to test the application:

| Email | Password |
|-------|----------|
| john@example.com | password123 |
| jane@example.com | password123 |

## API Reference

### Authentication
- `POST /auth/login` - Login with email and password
- `POST /auth/register` - Register a new user

### Projects
- `GET /projects` - Get all projects
- `GET /projects/:id` - Get a specific project with its tasks
- `POST /projects` - Create a new project
- `PATCH /projects/:id` - Update a project
- `DELETE /projects/:id` - Delete a project

### Tasks
- `GET /projects/:id/tasks` - Get tasks for a project
- `POST /projects/:id/tasks` - Create a task in a project
- `PATCH /tasks/:id` - Update a task
- `DELETE /tasks/:id` - Delete a task

All endpoints use `application/json` content type. Non-auth endpoints require `Authorization: Bearer <token>` header.

## Architecture Decisions

### State Management Separation
- **Zustand for Auth**: Lightweight, persistent authentication state
- **React Query for Server Data**: Automatic caching and synchronization of projects and tasks
- Rationale: Auth/theme are local and persistent; server data is remote and cacheable

### Component Structure
- Functional components with hooks
- Reusable components: TaskCard, TaskModal, ProtectedRoute
- Clear separation between pages, components, services, and state

### Axios with Interceptors
- Request interceptor adds JWT token to authorization headers
- Response interceptor handles 401 errors and clears authentication
- Centralized API request/response handling

### Theme Management
- Zustand store for dark/light mode toggle
- Material UI theme system with two pre-configured themes
- Theme preference persists via localStorage

### Mock Backend
- json-server auto-generates REST API from db.json
- Enables fast prototyping without backend development
- Easily modifiable test data

## What You'd Do With More Time

### Short Term
1. **Form Validation** - Add client-side validation (Zod/Yup)
2. **Search & Filter** - Search tasks and advanced filtering
3. **Drag & Drop** - Kanban board with task dragging between status columns

### Medium Term
1. **Real Backend Integration** - Connect to Go REST API with PostgreSQL
2. **Collaboration** - Task assignment and comments
3. **Advanced Filtering** - Saved filter views and complex queries

### Long Term
1. **Mobile App** - React Native version with offline support
2. **Analytics** - Task completion metrics and team productivity
3. **Real-time Updates** - WebSocket support for live collaboration
4. **Integrations** - Calendar, Slack, and webhook support
