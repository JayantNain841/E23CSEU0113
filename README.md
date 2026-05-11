# Notification Management System

A full-stack Notification Management System built using Next.js, Express.js, Material UI, and a reusable Logging Middleware.

---

# Features

## Frontend
- Notification Dashboard
- Real-time polling updates
- Filtering by notification type
- Pagination support
- Priority Inbox
- Responsive UI using Material UI

## Backend
- REST APIs using Express.js
- Notification fetching service
- Pagination and filtering logic
- Priority sorting algorithm
- Error handling with fallback data

## Logging Middleware
- Reusable logging utility
- External logging API integration
- Structured log handling
- Backend and frontend compatible logging

---

# Tech Stack

## Frontend
- Next.js
- TypeScript
- Material UI
- Axios

## Backend
- Node.js
- Express.js
- Axios
- dotenv

## Database Design
- SQL Schema Design

---

# Project Structure

```bash
E23CSEU0113/
│
├── logging_middleware/
│
├── notification_app_be/
│
├── notification_app_fe/
│
├── schema.sql
│
├── notification_system_design.md
│
└── README.md
```

---

# API Endpoints

## Backend APIs

### Fetch Notifications

```http
GET /notifications
```

Supports:
- pagination
- filtering

Example:

```http
/notifications?page=1&limit=10&type=Event
```

---

### Priority Notifications

```http
GET /notifications/priority
```

Returns notifications sorted by priority:

```text
Placement > Result > Event
```

---

# Real-Time Notifications

Implemented using polling:

```javascript
setInterval(() => {
  loadNotifications();
}, 10000);
```

Frontend fetches latest notifications every 10 seconds.

---

# Logging Middleware

Reusable logging middleware implemented with:

```javascript
Log(stack, level, package, message)
```

Supports:
- backend logs
- frontend logs
- error tracking
- API monitoring

---

# Database Schema

Database schema included in:

```text
schema.sql
```

Includes:
- notifications table
- users table
- indexing
- priority logic

---

# System Design

Detailed architecture and scalability explanation available in:

```text
notification_system_design.md
```

Includes:
- scalable architecture
- performance optimization
- caching
- polling
- real-time handling
- system flow

---

# Setup Instructions

## Backend

```bash
cd notification_app_be
npm install
node --watch src/server.js
```

---

## Frontend

```bash
cd notification_app_fe
npm install
npm run dev
```

---

# Screenshots

## Dashboard
- Notification cards
- Filtering
- Pagination
- Priority Inbox

---

# Future Improvements

- WebSocket integration
- Authentication
- Database integration
- Push notifications
- Redis caching

---

# Author

Jayant
