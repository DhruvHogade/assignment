# TaskFlow API Documentation

Base URL: `http://localhost:5000/api`

## Authentication

All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Auth Endpoints

### POST /auth/signup
Create a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": ""
  }
}
```

### POST /auth/login
Authenticate and get token.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": ""
  }
}
```

### GET /auth/me
Get current authenticated user. **Requires Auth**

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "64abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

## User Endpoints

### GET /users/profile
Get user profile. **Requires Auth**

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "64abc123...",
    "name": "John Doe",
    "email": "john@example.com",
    "avatar": "",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### PUT /users/profile
Update user profile. **Requires Auth**

**Request Body:**
```json
{
  "name": "John Updated",
  "email": "john.new@example.com"
}
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "64abc123...",
    "name": "John Updated",
    "email": "john.new@example.com",
    "avatar": "",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### PUT /users/password
Change password. **Requires Auth**

**Request Body:**
```json
{
  "currentPassword": "password123",
  "newPassword": "newpassword456"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Password updated successfully"
}
```

---

## Task Endpoints

### GET /tasks
Get all tasks for authenticated user. **Requires Auth**

**Query Parameters:**
| Parameter | Type | Description |
|-----------|------|-------------|
| status | string | Filter by status: `pending`, `in-progress`, `completed` |
| priority | string | Filter by priority: `low`, `medium`, `high` |
| search | string | Search in title and description |
| sort | string | Sort by: `title`, `priority`, `dueDate`, `oldest` |
| page | number | Page number (default: 1) |
| limit | number | Items per page (default: 10) |

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "_id": "64xyz789...",
      "title": "Complete project",
      "description": "Finish the web application",
      "status": "in-progress",
      "priority": "high",
      "dueDate": "2024-01-20T00:00:00.000Z",
      "user": "64abc123...",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

### GET /tasks/:id
Get single task. **Requires Auth**

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "64xyz789...",
    "title": "Complete project",
    "description": "Finish the web application",
    "status": "in-progress",
    "priority": "high",
    "dueDate": "2024-01-20T00:00:00.000Z",
    "user": "64abc123...",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### POST /tasks
Create new task. **Requires Auth**

**Request Body:**
```json
{
  "title": "New Task",
  "description": "Task description",
  "status": "pending",
  "priority": "medium",
  "dueDate": "2024-01-25"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "64xyz789...",
    "title": "New Task",
    "description": "Task description",
    "status": "pending",
    "priority": "medium",
    "dueDate": "2024-01-25T00:00:00.000Z",
    "user": "64abc123...",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### PUT /tasks/:id
Update task. **Requires Auth**

**Request Body:**
```json
{
  "title": "Updated Task",
  "status": "completed"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "_id": "64xyz789...",
    "title": "Updated Task",
    "status": "completed",
    ...
  }
}
```

### DELETE /tasks/:id
Delete task. **Requires Auth**

**Response (200):**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

### GET /tasks/stats/summary
Get task statistics. **Requires Auth**

**Response (200):**
```json
{
  "success": true,
  "data": {
    "total": 25,
    "pending": 10,
    "in-progress": 8,
    "completed": 7
  }
}
```

---

## Error Responses

All error responses follow this format:

```json
{
  "success": false,
  "message": "Error description"
}
```

| Status Code | Description |
|-------------|-------------|
| 400 | Bad Request - Validation error |
| 401 | Unauthorized - Invalid or missing token |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Internal error |

---

## Postman Collection

Import the following cURL commands into Postman:

```bash
# Signup
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password123"}'

# Get Tasks (replace <TOKEN> with JWT from login)
curl http://localhost:5000/api/tasks \
  -H "Authorization: Bearer <TOKEN>"

# Create Task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"title":"My Task","description":"Description","priority":"high"}'
```
