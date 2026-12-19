# Full-Stack Todo Application

A full-stack task-management application built with **React, TypeScript, Express, Bun, MongoDB, and Mongoose**. It demonstrates how a browser-based React interface communicates with a REST API, how users authenticate with a JWT stored in an HTTP-only cookie, and how each user can create and manage their own tasks.

> This README describes the code in this repository. It also calls out a few implementation gaps and security improvements worth addressing before deploying the project publicly.

## What the application does

### User authentication

- A visitor submits an email address and password from the authentication page.
- If the email is new, the server hashes the password and creates a user record.
- If the email already exists, the server compares the submitted password with the stored hash and logs the user in when it matches.
- The server signs a JWT and sends it in an `access_token` HTTP-only cookie.
- Protected API routes read and verify that cookie before allowing access.
- The user can log out, which clears the cookie.
- The frontend checks the current user and redirects unauthenticated visitors to `/auth`.

### Task management

Authenticated users can:

- **Create** a task.
- **Read** their task list, newest first.
- **Edit** the task text.
- **Mark** a task as completed.
- **Delete** a task.

Tasks have a text field, a completion flag, a reference to their owner, and Mongoose timestamps. The interface displays completed tasks with a completed label and struck-through text.

### Interface features

- React component-based UI.
- React Router page and protected-layout routing.
- Form handling with React Hook Form and Zod validation.
- Axios API client configured to send cookies (`withCredentials`).
- Reusable UI components and Tailwind CSS.
- Theme provider for light/dark theme support.
- A reusable `useApi` hook for loading data, tracking errors, and refetching.

## Technology stack

| Area | Technologies |
|---|---|
| Frontend | React 19, TypeScript, Vite |
| Routing | React Router |
| Styling / UI | Tailwind CSS 4, shadcn-style components, Base UI, Lucide icons |
| Forms / validation | React Hook Form, Zod, `@hookform/resolvers` |
| HTTP client | Axios |
| Backend | Express 5, TypeScript, Bun |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token, HTTP-only cookie |
| Password hashing | bcryptjs |
| Backend validation | Zod |

## Repository structure

```text
 todo-fullstack/
 ├── app/                         # React + Vite frontend
 │   ├── src/
 │   │   ├── api/                 # User and task API functions
 │   │   ├── components/          # Forms, task UI, theme and shared UI
 │   │   ├── hooks/               # useApi data-fetching hook
 │   │   ├── lib/                 # Axios client and utilities
 │   │   ├── pages/               # Authentication, task page and layouts
 │   │   ├── types/               # TypeScript and Zod types/schemas
 │   │   ├── App.tsx              # Application routes and health check
 │   │   └── main.tsx             # React entry point and providers
 │   ├── package.json
 │   └── vite.config.ts
 └── server/                      # Express API
     ├── src/
     │   ├── controller/          # User and task request handlers
     │   ├── db/                  # MongoDB connection
     │   ├── lib/                 # Token and password helpers
     │   ├── middleware/          # JWT authentication middleware
     │   ├── models/              # Mongoose User and Task models
     │   ├── routes/              # API route definitions
     │   ├── schema/              # Zod request schemas
     │   ├── types/               # Shared backend TypeScript declarations
     │   └── index.ts             # Express app setup and server entry point
     └── package.json
```

## Requirements

- [Bun](https://bun.sh/) installed.
- A MongoDB database (local MongoDB or a hosted MongoDB deployment).
- Two terminal windows: one for the backend and one for the frontend.

## Setup and run locally

### 1. Configure the backend

Open a terminal in the `server` directory and install dependencies:

```bash
cd server
bun install
```

Create a `server/.env` file with these variables (use your own values):

```env
MONGO_URI=mongodb://127.0.0.1:27017/todo-fullstack
PORT=5004
JWT_S_KEY=replace-this-with-a-long-random-secret
CORS_ORIGIN=http://localhost:5173
```

`MONGO_URI` must point to a database you can access. `CORS_ORIGIN` should match the frontend's origin exactly. Keep real credentials and secrets out of source control.

Start the API in development mode:

```bash
bun run dev
```

The backend defaults to `http://localhost:5004`.

### 2. Configure the frontend

In a second terminal:

```bash
cd app
bun install
```

Create `app/.env`:

```env
VITE_SERVER_BASEURL=http://localhost:5004/auth
```

The frontend API client uses this URL as the base for authentication and task endpoints. The health-check helper removes the trailing `/auth` portion to call `/health`.

Start the Vite development server:

```bash
bun run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

### 3. Build and quality checks

From the `app` directory:

```bash
bun run build
bun run typecheck
bun run lint
```

The backend package currently provides `dev` and `start` scripts:

```bash
cd server
bun run start
```

## API reference

The backend mounts both user and task routers under `/auth`.

| Method | Endpoint | Authentication | Purpose |
|---|---|---:|---|
| `GET` | `/health` | No | Health response and MongoDB connection check |
| `POST` | `/auth/create/user` | No | Register a new email/password or log in an existing user |
| `POST` | `/auth/log-out/user` | No | Clear the authentication cookie |
| `GET` | `/auth/get/user` | Yes | Return the authenticated user's profile |
| `POST` | `/auth/add/task` | Yes | Create a task |
| `GET` | `/auth/all/task` | Yes | List the authenticated user's tasks |
| `PATCH` | `/auth/update/task?taskId=ID` | Yes | Update a task's text and/or completion status |
| `DELETE` | `/auth/delete/task?taskId=ID` | Yes | Delete a task |

### Example request bodies

Register / log in:

```json
{
  "email": "person@example.com",
  "password": "Example@1234"
}
```

Create a task:

```json
{
  "task": "Learn how the frontend calls the backend"
}
```

Update a task:

```json
{
  "task": "Finish the API documentation",
  "taskDone": true
}
```

The task API expects the browser to retain and send the `access_token` cookie. When testing protected endpoints with an API client, preserve the cookie returned by the login/register request.

## Validation rules in the current code

- Backend authentication schema requires a valid email and a password matching a 10–16 character pattern containing uppercase and lowercase letters, a digit, and a special character.
- Frontend authentication schema uses the same password pattern and validates the email.
- Frontend task form requires at least 10 characters.
- Backend task schema requires a string for `task`; `taskDone` defaults to `false`.

## What you can learn from this project

This repository is useful as a learning project because it connects many common full-stack concepts in one small application.

1. **React fundamentals:** components, props, state, event handlers, conditional rendering, and rendering arrays.
2. **Frontend routing:** public routes, protected routes, layouts, nested routes, redirects, and navigation after login.
3. **Form management:** controlled form fields, React Hook Form, form submission, validation messages, and server-side error display.
4. **Schema validation:** defining Zod schemas and using inferred TypeScript types to keep form data consistent.
5. **REST API design:** mapping create/read/update/delete operations to HTTP methods and endpoints.
6. **Client/server communication:** configuring Axios, sending JSON, handling responses and errors, and sending cookies across origins.
7. **Backend architecture:** separating routes, controllers, middleware, models, database code, and helper functions.
8. **Authentication flow:** password hashing and comparison, JWT signing and verification, cookie-based sessions, and protected endpoints.
9. **MongoDB data modelling:** Mongoose schemas, ObjectId references, timestamps, queries, sorting, and update operations.
10. **TypeScript in a full-stack app:** request/response types, component props, inferred schema types, and typed API responses.
11. **Reusable hooks:** using `useEffect`, `useState`, and `useCallback` to fetch data and trigger refetches.
12. **UI composition:** reusable controls, Tailwind utility classes, icons, and theme management.
13. **Debugging and validation:** tracing a request from a form through Axios, Express routes, middleware, controller, and database.

## Important improvements before production

The following are observations from the current source code, not features the README assumes are already complete:

- **Fix task deletion ownership.** `deleteATask` currently deletes by `_id` only. It should also include the authenticated user's ID in the delete filter, as the update and list handlers do, so one user cannot delete another user's task by supplying its ID.
- **Increase password-hash work factor.** `hashPassword` currently calls `bcrypt.hash(pass, 2)`. A cost factor of 2 is far too low for production; use a suitably stronger work factor and rehash/migrate existing passwords as appropriate.
- **Add JWT expiry.** The token is currently signed without an `expiresIn` option. Add a sensible expiry and handle expired tokens consistently.
- **Harden cookie settings for deployment.** The login cookie currently uses `secure: false`. Use secure cookies over HTTPS in production, review `sameSite` for the deployment topology, and configure cookie clearing with matching options.
- **Load environment variables explicitly.** The backend imports `dotenv` but does not call `dotenv.config()`. Ensure environment variables are loaded (or use Bun's supported `.env` loading behavior consistently) and fail clearly if required values are missing.
- **Connect to MongoDB once at startup.** The `/health` handler currently calls `connectDB()` each time it is requested. Prefer establishing the connection during server startup and make the health route report the existing connection state.
- **Improve health-check behaviour.** The frontend currently treats a health-check error as a database connection failure. Return useful status details and distinguish API availability from database availability.
- **Review logout protection and error handling.** Consider requiring authentication for logout and use consistent response shapes/status codes.
- **Add automated tests.** Cover registration/login, invalid credentials, unauthenticated access, task CRUD, and cross-user access restrictions.
- **Add operational safeguards.** Use rate limiting for authentication, secure secret management, input limits, logging that avoids sensitive data, and production CORS settings.

## Current scope and limitations

- The repository contains a single-user-owned task list per account; it does not currently show collaboration, sharing, teams, due dates, priorities, reminders, search, or task categories.
- The task interface supports adding, editing, completing, and deleting tasks. It does not show a separate undo or restore feature.
- The backend's task update schema requires `task` as a string, so a completion update should include the task text as the current frontend does.
- The README does not include real environment values. Configure your own local `.env` files.

## Suggested learning path

If you are studying the code, follow one complete feature from beginning to end:

1. Start with `app/src/components/task-form.tsx` and see how the form validates and submits.
2. Follow `add_task_API` in `app/src/api/task.api.ts` and the Axios instance in `app/src/lib/axios.ts`.
3. Find the matching route in `server/src/routes/task.routes.ts`.
4. Read `AuthMiddleWare` to understand how the cookie becomes `req.user`.
5. Follow `createATask` in `server/src/controller/task.controller.ts`.
6. Inspect `Task` in `server/src/models/task.model.ts` to see how the record is stored.
7. Return to the frontend and see how `refetch` reloads the task list.

Repeat this path for update and delete operations. Then trace registration/login through `auth-form.tsx`, `user.api.ts`, `user.routes.ts`, `user.controller.ts`, and the password/JWT helper files.

---

**Project type:** Full-stack learning project / Todo CRUD application  
**Frontend directory:** `app/`  
**Backend directory:** `server/`

`may be AI used to create readme file`
