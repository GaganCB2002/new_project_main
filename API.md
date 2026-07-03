# LifeOS AI API Documentation

Base URL: `http://localhost:3000`

## Authentication

LifeOS uses **JWT-based authentication** stored in an HTTP-only cookie named `lifeos_session`.

- Register or login to receive the session cookie.
- All protected endpoints require a valid `lifeos_session` cookie.
- Sessions expire after a configurable duration; re-authenticate to renew.
- Logout clears the session cookie server-side.

### Error Response Format

All errors follow a consistent structure:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable description"
  }
}
```

Common HTTP status codes:

| Code | Description                |
| ---- | -------------------------- |
| 200  | Success                    |
| 201  | Created                    |
| 400  | Bad request / Validation   |
| 401  | Unauthorized (no session)  |
| 403  | Forbidden                  |
| 404  | Not found                  |
| 409  | Conflict                   |
| 422  | Unprocessable entity       |
| 429  | Rate limited               |
| 500  | Internal server error      |

---

## Auth Endpoints

### POST /api/auth/register

Create a new account.

**Authentication:** No

**Request body:**

```json
{
  "email": "user@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Response** `201`:

```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER",
    "createdAt": "2025-01-01T00:00:00.000Z"
  }
}
```

**Errors:** `400` — Missing or invalid fields; `409` — Email already registered.

---

### POST /api/auth/login

Sign in with email and password.

**Authentication:** No

**Request body:**

```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response** `200`:

```json
{
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER"
  }
}
```

**Errors:** `401` — Invalid credentials; `400` — Missing email or password.

---

### POST /api/auth/logout

Sign out and destroy the session.

**Authentication:** Yes

**Request body:** None

**Response** `200`:

```json
{
  "message": "Logged out successfully"
}
```

---

### GET /api/auth/session

Get the current authenticated session and user data.

**Authentication:** Yes

**Request body:** None

**Response** `200`:

```json
{
  "authenticated": true,
  "user": {
    "id": "uuid",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER",
    "avatar": null,
    "createdAt": "2025-01-01T00:00:00.000Z"
  }
}
```

**Errors:** `401` — No valid session.

---

## Tasks

### GET /api/tasks

List tasks for the authenticated user.

**Authentication:** Yes

**Query parameters:**

| Param     | Type   | Description                                      |
| --------- | ------ | ------------------------------------------------ |
| status    | string | Filter by status: `TODO`, `IN_PROGRESS`, `DONE`  |
| priority  | string | Filter by priority: `LOW`, `MEDIUM`, `HIGH`, `URGENT` |
| projectId | string | Filter by project                                |
| category  | string | Filter by category                               |
| search    | string | Search by title                                  |
| dueBefore | string | ISO date – tasks due before this date            |
| dueAfter  | string | ISO date – tasks due after this date             |
| sortBy    | string | `dueDate`, `priority`, `createdAt`, `updatedAt`  |
| order     | string | `asc` or `desc` (default `desc`)                 |
| page      | number | Page number (default 1)                          |
| limit     | number | Items per page (default 20, max 100)             |

**Response** `200`:

```json
{
  "tasks": [
    {
      "id": "uuid",
      "title": "Buy groceries",
      "description": "Milk, eggs, bread",
      "priority": "HIGH",
      "status": "TODO",
      "category": "personal",
      "labels": ["shopping"],
      "dueDate": "2025-01-15T00:00:00.000Z",
      "scheduledAt": null,
      "estimatedMinutes": 30,
      "isRecurring": false,
      "recurrenceRule": null,
      "projectId": null,
      "sortOrder": 0,
      "completedAt": null,
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z",
      "subTasks": [],
      "project": null
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 42,
    "totalPages": 3
  }
}
```

---

### POST /api/tasks

Create a new task.

**Authentication:** Yes

**Request body:**

```json
{
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "priority": "HIGH",
  "status": "TODO",
  "category": "personal",
  "labels": ["shopping"],
  "dueDate": "2025-01-15T00:00:00.000Z",
  "scheduledAt": null,
  "estimatedMinutes": 30,
  "isRecurring": false,
  "recurrenceRule": null,
  "projectId": null,
  "parentTaskId": null,
  "sortOrder": 0
}
```

**Response** `201`:

```json
{
  "task": {
    "id": "uuid",
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "priority": "HIGH",
    "status": "TODO",
    "category": "personal",
    "labels": ["shopping"],
    "dueDate": "2025-01-15T00:00:00.000Z",
    "scheduledAt": null,
    "estimatedMinutes": 30,
    "isRecurring": false,
    "recurrenceRule": null,
    "projectId": null,
    "parentTaskId": null,
    "sortOrder": 0,
    "completedAt": null,
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

**Errors:** `400` — Missing title.

---

### GET /api/tasks/[id]

Get a single task by ID.

**Authentication:** Yes

**Response** `200`:

```json
{
  "task": {
    "id": "uuid",
    "title": "Buy groceries",
    "description": "Milk, eggs, bread",
    "priority": "HIGH",
    "status": "TODO",
    "category": "personal",
    "labels": ["shopping"],
    "dueDate": "2025-01-15T00:00:00.000Z",
    "scheduledAt": null,
    "estimatedMinutes": 30,
    "isRecurring": false,
    "recurrenceRule": null,
    "projectId": null,
    "sortOrder": 0,
    "completedAt": null,
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z",
    "subTasks": [],
    "project": null
  }
}
```

**Errors:** `404` — Task not found.

---

### PATCH /api/tasks/[id]

Update a task. Only provided fields are changed.

**Authentication:** Yes

**Request body:** Any subset of task fields (same schema as POST).

```json
{
  "status": "DONE",
  "completedAt": "2025-01-10T12:00:00.000Z"
}
```

**Response** `200`:

```json
{
  "task": { "...": "Updated task object" }
}
```

**Errors:** `404` — Task not found.

---

### DELETE /api/tasks/[id]

Delete a task.

**Authentication:** Yes

**Response** `200`:

```json
{
  "message": "Task deleted successfully"
}
```

**Errors:** `404` — Task not found.

---

## Habits

### GET /api/habits

List habits for the authenticated user.

**Authentication:** Yes

**Query parameters:**

| Param | Type   | Description                     |
| ----- | ------ | ------------------------------- |
| isActive | boolean | Filter by active/inactive    |
| frequency | string | `DAILY`, `WEEKLY`, `MONTHLY` |

**Response** `200`:

```json
{
  "habits": [
    {
      "id": "uuid",
      "name": "Morning run",
      "icon": "🏃",
      "color": "#FF5733",
      "frequency": "DAILY",
      "targetCount": 1,
      "unit": "km",
      "reminderTime": "07:00",
      "isActive": true,
      "createdAt": "2025-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### POST /api/habits

Create a new habit.

**Authentication:** Yes

**Request body:**

```json
{
  "name": "Morning run",
  "icon": "🏃",
  "color": "#FF5733",
  "frequency": "DAILY",
  "targetCount": 1,
  "unit": "km",
  "reminderTime": "07:00"
}
```

**Response** `201`:

```json
{
  "habit": {
    "id": "uuid",
    "name": "Morning run",
    "icon": "🏃",
    "color": "#FF5733",
    "frequency": "DAILY",
    "targetCount": 1,
    "unit": "km",
    "reminderTime": "07:00",
    "isActive": true,
    "createdAt": "2025-01-01T00:00:00.000Z"
  }
}
```

**Errors:** `400` — Missing name.

---

### GET /api/habits/[id]

Get a single habit with its recent logs.

**Authentication:** Yes

**Response** `200`:

```json
{
  "habit": {
    "id": "uuid",
    "name": "Morning run",
    "frequency": "DAILY",
    "targetCount": 1,
    "unit": "km",
    "isActive": true,
    "createdAt": "2025-01-01T00:00:00.000Z",
    "logs": [
      {
        "id": "uuid",
        "logDate": "2025-01-10T00:00:00.000Z",
        "count": 1,
        "completed": true
      }
    ]
  }
}
```

**Errors:** `404` — Habit not found.

---

### PATCH /api/habits/[id]

Update a habit.

**Authentication:** Yes

**Request body:** Any subset of habit fields.

**Response** `200`: Updated habit object.

**Errors:** `404` — Habit not found.

---

### DELETE /api/habits/[id]

Delete a habit and all its logs.

**Authentication:** Yes

**Response** `200`:

```json
{
  "message": "Habit deleted successfully"
}
```

**Errors:** `404` — Habit not found.

---

### GET /api/habits/[id]/logs

Get logs for a specific habit.

**Authentication:** Yes

**Query parameters:**

| Param | Type   | Description                       |
| ----- | ------ | --------------------------------- |
| from  | string | ISO date – start of range         |
| to    | string | ISO date – end of range           |

**Response** `200`:

```json
{
  "logs": [
    {
      "id": "uuid",
      "habitId": "uuid",
      "logDate": "2025-01-10T00:00:00.000Z",
      "count": 1,
      "completed": true,
      "createdAt": "2025-01-10T00:00:00.000Z"
    }
  ]
}
```

---

### POST /api/habits/[id]/logs

Log a habit completion for a date.

**Authentication:** Yes

**Request body:**

```json
{
  "logDate": "2025-01-10T00:00:00.000Z",
  "count": 1,
  "completed": true
}
```

**Response** `201`:

```json
{
  "log": {
    "id": "uuid",
    "habitId": "uuid",
    "logDate": "2025-01-10T00:00:00.000Z",
    "count": 1,
    "completed": true,
    "createdAt": "2025-01-10T00:00:00.000Z"
  }
}
```

**Errors:** `400` — Missing logDate; `409` — Log already exists for this habit and date.

---

## Daily Plans

### GET /api/daily-plans

List daily plans for the authenticated user.

**Authentication:** Yes

**Query parameters:**

| Param | Type   | Description               |
| ----- | ------ | ------------------------- |
| from  | string | ISO date – start of range |
| to    | string | ISO date – end of range   |
| page  | number | Page number               |
| limit | number | Items per page            |

**Response** `200`:

```json
{
  "plans": [
    {
      "id": "uuid",
      "planDate": "2025-01-10T00:00:00.000Z",
      "schedule": [
        { "start": "09:00", "end": "10:00", "activity": "Team standup", "taskId": null }
      ],
      "aiSuggestions": ["Focus on high-priority tasks in the morning"],
      "score": 85.5,
      "isGenerated": true,
      "createdAt": "2025-01-01T00:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 10,
    "totalPages": 1
  }
}
```

---

### POST /api/daily-plans

Create or replace a daily plan for a specific date.

**Authentication:** Yes

**Request body:**

```json
{
  "planDate": "2025-01-10T00:00:00.000Z",
  "schedule": [
    { "start": "09:00", "end": "10:00", "activity": "Team standup" }
  ],
  "score": null,
  "isGenerated": false
}
```

**Response** `201`:

```json
{
  "plan": {
    "id": "uuid",
    "planDate": "2025-01-10T00:00:00.000Z",
    "schedule": [],
    "aiSuggestions": null,
    "score": null,
    "isGenerated": false,
    "createdAt": "2025-01-01T00:00:00.000Z"
  }
}
```

**Errors:** `400` — Missing planDate; `409` — Plan already exists for this date (use PATCH to update).

---

### GET /api/daily-plans/today

Get or generate today's daily plan.

**Authentication:** Yes

**Response** `200`:

```json
{
  "plan": {
    "id": "uuid",
    "planDate": "2025-01-10T00:00:00.000Z",
    "schedule": [],
    "aiSuggestions": ["Focus on high-priority tasks in the morning"],
    "score": null,
    "isGenerated": true,
    "createdAt": "2025-01-10T00:00:00.000Z"
  }
}
```

---

### POST /api/daily-plans/today

Generate or regenerate today's plan using AI suggestions.

**Authentication:** Yes

**Request body:** None

**Response** `200`:

```json
{
  "plan": {
    "id": "uuid",
    "planDate": "2025-01-10T00:00:00.000Z",
    "schedule": [],
    "aiSuggestions": ["Focus on high-priority tasks in the morning"],
    "score": null,
    "isGenerated": true,
    "createdAt": "2025-01-10T00:00:00.000Z"
  }
}
```

---

## Notifications

### GET /api/notifications

List notifications for the authenticated user.

**Authentication:** Yes

**Query parameters:**

| Param | Type    | Description                                    |
| ----- | ------- | ---------------------------------------------- |
| isRead | boolean | Filter by read/unread                         |
| type   | string  | Filter by type: `INFO`, `WARNING`, `ALARM`     |
| page   | number  | Page number                                    |
| limit  | number  | Items per page                                 |

**Response** `200`:

```json
{
  "notifications": [
    {
      "id": "uuid",
      "title": "Task due soon",
      "body": "Buy groceries is due in 30 minutes",
      "type": "WARNING",
      "channel": "IN_APP",
      "isRead": false,
      "isAlarm": false,
      "taskId": "uuid",
      "reminderCount": 0,
      "sentAt": "2025-01-10T09:30:00.000Z",
      "readAt": null
    }
  ],
  "unreadCount": 3,
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 15,
    "totalPages": 1
  }
}
```

---

### POST /api/notifications

Create a notification (typically for system-triggered alerts or testing).

**Authentication:** Yes

**Request body:**

```json
{
  "title": "Custom notification",
  "body": "This is a test",
  "type": "INFO",
  "channel": "IN_APP",
  "taskId": null
}
```

**Response** `201`:

```json
{
  "notification": {
    "id": "uuid",
    "title": "Custom notification",
    "body": "This is a test",
    "type": "INFO",
    "channel": "IN_APP",
    "isRead": false,
    "isAlarm": false,
    "taskId": null,
    "reminderCount": 0,
    "sentAt": "2025-01-10T09:30:00.000Z",
    "readAt": null
  }
}
```

---

### PATCH /api/notifications/[id]

Mark a notification as read or update it.

**Authentication:** Yes

**Request body:**

```json
{
  "isRead": true
}
```

**Response** `200`:

```json
{
  "notification": {
    "id": "uuid",
    "isRead": true,
    "readAt": "2025-01-10T10:00:00.000Z",
    "...": "..."
  }
}
```

**Errors:** `404` — Notification not found.

---

### DELETE /api/notifications/[id]

Delete a notification.

**Authentication:** Yes

**Response** `200`:

```json
{
  "message": "Notification deleted successfully"
}
```

**Errors:** `404` — Notification not found.

---

## Chat

### POST /api/chat

Send a message to the AI assistant and receive a response.

**Authentication:** Yes

**Request body:**

```json
{
  "content": "What's on my schedule today?",
  "metadata": null
}
```

**Response** `200`:

```json
{
  "message": {
    "id": "uuid",
    "role": "ASSISTANT",
    "content": "Here's your schedule for today...",
    "metadata": null,
    "createdAt": "2025-01-10T10:00:00.000Z"
  }
}
```

**Errors:** `400` — Missing content.

---

### GET /api/chat/history

Get chat message history for the authenticated user.

**Authentication:** Yes

**Query parameters:**

| Param | Type   | Description            |
| ----- | ------ | ---------------------- |
| page  | number | Page number            |
| limit | number | Items per page (max 50)|

**Response** `200`:

```json
{
  "messages": [
    {
      "id": "uuid",
      "role": "USER",
      "content": "What's on my schedule today?",
      "metadata": null,
      "createdAt": "2025-01-10T10:00:00.000Z"
    },
    {
      "id": "uuid",
      "role": "ASSISTANT",
      "content": "Here's your schedule for today...",
      "metadata": null,
      "createdAt": "2025-01-10T10:00:01.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 128,
    "totalPages": 7
  }
}
```

---

## Analytics

### GET /api/analytics

Get productivity analytics and statistics.

**Authentication:** Yes

**Query parameters:**

| Param | Type   | Description                            |
| ----- | ------ | -------------------------------------- |
| from  | string | ISO date – start of analysis range     |
| to    | string | ISO date – end of analysis range       |
| period | string | Aggregation: `daily`, `weekly`, `monthly` |

**Response** `200`:

```json
{
  "productivityScore": {
    "current": 78.5,
    "trend": "increasing",
    "dailyScores": [
      {
        "scoreDate": "2025-01-10T00:00:00.000Z",
        "dailyScore": 85.0,
        "tasksCompleted": 8,
        "tasksMissed": 2,
        "focusMinutes": 240,
        "habitsCompleted": 3
      }
    ]
  },
  "tasks": {
    "total": 42,
    "completed": 38,
    "overdue": 4,
    "byStatus": { "TODO": 10, "IN_PROGRESS": 5, "DONE": 27 },
    "byPriority": { "LOW": 5, "MEDIUM": 15, "HIGH": 12, "URGENT": 10 }
  },
  "habits": {
    "total": 5,
    "active": 4,
    "streaks": [
      { "habitId": "uuid", "name": "Morning run", "currentStreak": 7, "longestStreak": 14 }
    ]
  },
  "summary": "You had a productive week. Focus on high-priority tasks."
}
```

---

## User Preferences

### GET /api/user/preferences

Get the authenticated user's preferences.

**Authentication:** Yes

**Response** `200`:

```json
{
  "preferences": {
    "timezone": "America/New_York",
    "country": "US",
    "language": "en",
    "profession": "Software Engineer",
    "age": 30,
    "wakeUpTime": "07:00",
    "sleepTime": "23:00",
    "officeStart": "09:00",
    "officeEnd": "18:00",
    "workingDays": "[\"Monday\",\"Tuesday\",\"Wednesday\",\"Thursday\",\"Friday\"]",
    "fitnessGoals": "[\"Exercise 3x per week\"]",
    "healthGoals": "[\"Drink 8 glasses of water daily\"]",
    "careerGoals": "[\"Complete certification by Q3\"]",
    "learningGoals": "[]",
    "personalGoals": "[]",
    "reminderStyle": "GENTLE",
    "notificationSound": "DEFAULT",
    "onboardingComplete": true
  }
}
```

---

### PATCH /api/user/preferences

Update user preferences. Only provided fields are changed.

**Authentication:** Yes

**Request body:** Any subset of preferences fields.

```json
{
  "timezone": "Europe/London",
  "language": "en-GB"
}
```

**Response** `200`:

```json
{
  "preferences": { "...": "Updated preferences object" }
}
```

---

## Onboarding

### GET /api/user/onboarding

Get the current onboarding state.

**Authentication:** Yes

**Response** `200`:

```json
{
  "onboarding": {
    "onboardingComplete": false,
    "preferences": { "...": "Partial or full preferences object" }
  }
}
```

---

### PUT /api/user/onboarding

Save onboarding data and optionally mark onboarding as complete.

**Authentication:** Yes

**Request body:**

```json
{
  "timezone": "America/New_York",
  "country": "US",
  "language": "en",
  "profession": "Software Engineer",
  "age": 30,
  "wakeUpTime": "07:00",
  "sleepTime": "23:00",
  "officeStart": "09:00",
  "officeEnd": "18:00",
  "workingDays": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
  "fitnessGoals": ["Exercise 3x per week"],
  "healthGoals": [],
  "careerGoals": [],
  "learningGoals": [],
  "personalGoals": [],
  "reminderStyle": "GENTLE",
  "notificationSound": "DEFAULT",
  "onboardingComplete": true
}
```

**Response** `200`:

```json
{
  "preferences": { "...": "Updated preferences" },
  "onboardingComplete": true
}
```

---

## User Goals

### PATCH /api/user/goals

Update user goals (fitness, health, career, learning, personal).

**Authentication:** Yes

**Request body:**

```json
{
  "fitnessGoals": ["Exercise 3x per week", "Run 5km"],
  "healthGoals": ["Drink 8 glasses of water"],
  "careerGoals": ["Complete certification"],
  "learningGoals": ["Learn TypeScript"],
  "personalGoals": ["Read 12 books"]
}
```

**Response** `200`:

```json
{
  "preferences": { "...": "Updated preferences object with new goals" }
}
```

---

## General Notes

### Pagination

List endpoints that support pagination accept `page` and `limit` query parameters. The response includes a `pagination` object:

```json
{
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

Default `limit` is 20; maximum is 100.

### Filtering

- Date range filters use ISO 8601 strings (`YYYY-MM-DDTHH:mm:ss.sssZ`).
- String filters are case-insensitive partial matches unless noted.
- Multiple query parameters are combined with AND logic.

### Sorting

- Use `sortBy` and `order` (asc/desc) query parameters.
- Available sort fields vary by endpoint (see each endpoint's documentation).
- Default sort is by `createdAt` descending unless otherwise specified.

### Rate Limiting

API endpoints may enforce rate limiting. When rate-limited, the API returns `429` with a standard error response. Include retry logic in your client.

### Security

- All authenticated endpoints require the `lifeos_session` cookie.
- Passwords are hashed — never stored in plain text.
- Session tokens are rotated on login/logout.
- MFA support is available via the `mfaEnabled` / `mfaSecret` user fields.
