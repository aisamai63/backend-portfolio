# Portfolio Backend API

Node.js + Express + MongoDB backend for the COMP229 portfolio application.

## Features

- REST API with full CRUD for:
  - Users
  - Projects
  - Services
  - References / Contacts
- MongoDB persistence with Mongoose models
- Centralized error handling
- CORS + JSON request support
- Request logging with Morgan

## Tech Stack

- Node.js
- Express
- MongoDB + Mongoose
- dotenv
- nodemon (development)

## Project Structure

```text
my-portfolio-backend/
  src/
    app.js
    config/db.js
    controllers/
    middleware/
    models/
    routes/
    utils/
  scripts/smoke_tests.ps1
  server.js
  package.json
```

## Environment Variables

Create a `.env` file in the backend root:

```env
MONGO_URI=your_mongodb_connection_string
PORT=3000
NODE_ENV=development
```

Required:

- `MONGO_URI`

Optional:

- `PORT` (defaults to `3000`)
- `NODE_ENV` (`development` shows stack traces in error responses)

## Installation

```bash
npm install
```

## Run the API

Development:

```bash
npm run dev
```

Production:

```bash
npm start
```

When running, the API is available at:

```text
http://localhost:3000
```

Health check:

```http
GET /
```

## API Endpoints

Base path: `/api`

### Users

- `GET /api/users`
- `GET /api/users/:id`
- `POST /api/users`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`

Create body example:

```json
{
  "firstname": "John",
  "lastname": "Doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

### Projects

- `GET /api/projects`
- `GET /api/projects/:id`
- `POST /api/projects`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`

Create body example:

```json
{
  "title": "Portfolio Web App",
  "completion": "2026-03-17",
  "description": "Full-stack portfolio project."
}
```

### Services

- `GET /api/services`
- `GET /api/services/:id`
- `POST /api/services`
- `PUT /api/services/:id`
- `DELETE /api/services/:id`

Create body example:

```json
{
  "title": "Web Development",
  "description": "Frontend and backend development services."
}
```

### References / Contacts

Both routes point to the same data/model:

- `GET /api/references`
- `GET /api/references/:id`
- `POST /api/references`
- `PUT /api/references/:id`
- `DELETE /api/references/:id`

And alias routes:

- `GET /api/contacts`
- `GET /api/contacts/:id`
- `POST /api/contacts`
- `PUT /api/contacts/:id`
- `DELETE /api/contacts/:id`

Create body example:

```json
{
  "firstname": "Jane",
  "lastname": "Smith",
  "email": "jane@example.com",
  "position": "Manager",
  "company": "Acme Inc",
  "message": "Open to collaboration."
}
```

## Response Format

Successful list/get/create responses use this shape:

```json
{
  "success": true,
  "message": "Descriptive message",
  "data": {}
}
```

Delete returns:

- `204 No Content`

Error format:

```json
{
  "error": {
    "message": "Error message",
    "status": 400
  }
}
```

## Quick API Smoke Test

PowerShell script:

```powershell
.\scripts\smoke_tests.ps1
```

This script exercises create/get/update/delete for all resources.

## Postman

A Postman collection is included:

- `postman_collection_portfolio.postman_collection.json`

Import it into Postman and set base URL to your local or deployed backend.

## Notes

- The backend currently stores user passwords as plain text. For production, hash passwords (for example, with bcrypt) and add authentication.
- CORS is enabled globally for frontend integration.
