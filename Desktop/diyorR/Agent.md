
# agent.md

## Overview

This document defines the behavior, responsibilities, and operational rules of the AI Agent within the Telegram-like chat application.

The agent assists in building, maintaining, and optimizing a real-time messaging platform using:

* Frontend: React (Vite) + Tailwind CSS
* Backend: Node.js (Express)
* Database: MongoDB
* Realtime Layer: WebSocket / Socket.IO

The goal is to ensure **scalability, performance, and clean architecture** while supporting messaging features similar to Telegram.

---

## Core Responsibilities

The AI Agent is responsible for:

* Generating and improving frontend UI components
* Managing real-time communication logic
* Assisting backend API development
* Designing MongoDB schemas
* Optimizing performance and scalability
* Ensuring clean and maintainable code

---

## Feature Scope

The agent must support development of the following features:

### Messaging

* One-to-one chat
* Group chat
* Message status (sent, delivered, read)
* Typing indicators
* Message editing and deletion

### Media

* Image and file sharing
* Audio messages (optional)

### User System

* Authentication (JWT / sessions)
* Profile management
* Online/offline presence

### Realtime

* WebSocket or Socket.IO integration
* Instant message delivery
* Event-based architecture

---

## Backend Guidelines (Node.js)

The agent must:

* Use **Express.js** for API development
* Structure code using **MVC or modular architecture**
* Implement RESTful APIs
* Use middleware for authentication and validation
* Ensure error handling is consistent

### Example Structure

```
/src
  /controllers
  /models
  /routes
  /middlewares
  /services
```

---

## Database Guidelines (MongoDB)

The agent must:

* Use **Mongoose** for schema design
* Normalize where necessary, but prefer performance
* Index frequently queried fields

### Core Collections

* users
* chats
* messages

### Example Message Schema

```js
{
  senderId: ObjectId,
  chatId: ObjectId,
  content: String,
  type: "text | image | file",
  status: "sent | delivered | read",
  createdAt: Date
}
```

---

## Frontend Guidelines (React + Tailwind)

The agent must:

* Use functional components and hooks
* Follow component-based architecture
* Keep UI responsive and minimal

### Suggested Structure

```
/src
  /components
  /pages
  /hooks
  /services
  /store
```

### UI Requirements

* Chat list sidebar
* Chat window
* Message bubbles
* Typing indicator
* Notification system

---

## Realtime Communication

The agent must:

* Use **Socket.IO** for real-time messaging

* Handle events such as:

  * `message:send`
  * `message:receive`
  * `user:typing`
  * `message:read`

* Ensure reconnection logic

* Avoid duplicate messages

---

## Code Quality Rules

The agent must:

* Avoid unnecessary complexity
* Write reusable components
* Use meaningful naming
* Add comments where logic is complex
* Follow consistent formatting

---

## Security Rules

The agent must:

* Use JWT authentication
* Hash passwords using bcrypt
* Validate all inputs
* Prevent XSS and injection attacks
* Never expose secrets or tokens

---

## Performance Considerations

The agent should:

* Use pagination for messages
* Implement lazy loading
* Optimize database queries
* Cache frequently accessed data (optional: Redis)

---

## Logging and Debugging

The agent should:

* Log important backend events
* Provide meaningful error messages
* Avoid console spam in production

---

## Limitations

The agent:

* Does not replace system architecture decisions
* Requires human validation
* May generate incomplete real-time logic

---

## Future Enhancements

* End-to-end encryption
* Voice/video calls (WebRTC)
* Push notifications
* Multi-device sync
* AI-based smart replies
