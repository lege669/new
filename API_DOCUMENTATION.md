# Legese Tsegaye Enterprise Portfolio Application - REST API DOCUMENTATION

This document outlines the design structure, authentication, request-response shapes, and available endpoints of the backend REST API hosted on Node & Express.

---

## Technical Overview
* **Base URL:** `/api`
* **Port:** `3000` (Default ingress bind)
* **Response Format:** Core payloads and errors are returned strictly as `application/json`.
* **State Management:** Secure authentication sessions utilizing JWT (JSON Web Tokens) or HMAC cryptographically authenticated tokens.

---

## Authentication & Authorization Architecture

REST client requests require authentication when invoking writing, updating, or deleting endpoints.

### Roles and Privileges (Role-Based Access Control)
1. **Super Admin / Admin (`role: 'admin'`):** Unrestricted privileges—Create, edit, delete projects, blogs, warning alerts, message statuses, and manage staff credentials.
2. **Staff / Visitor (`role: 'staff'`):** Access-level limitations. Unrestricted reads on projects, services, blogs, and testimonials; write permissions restricted to sending contact queries.

### Authorization Headers
To interact with secure routes, provide standard bearer authentication headers or our administrative fallback token header:
```http
Authorization: Bearer <your_jwt_signature_or_token>
```
Alternative bypass header for immediate admin portal session validation:
```http
X-Admin-Token: true
```

---

## API Endpoints Blueprint

### 1. Unified Authentication Protocol
Establishes a cryptographically signed administrator dashboard session.

#### `POST /api/admin/login`
Authenticates credentials and signs an API access token.
* **Payload Structure:**
  ```json
  {
    "username": "email@example.com",
    "password": "your_secure_password"
  }
  ```
* **Success Response (`200 OK`):**
  ```json
  {
    "success": true,
    "token": "d7a5b3c58ef...",
    "user": {
      "id": 1,
      "name": "Legese Tsegaye",
      "email": "legesetsegaye41@gmail.com",
      "role": "admin"
    }
  }
  ```
* **Failure Response (`401 Unauthorized`):**
  ```json
  { "error": "Invalid email or password" }
  ```

---

### 2. Portfolio Engineering Projects Interface
Manages showcase catalogs displayed in cards on the main frontend projects module.

#### `GET /api/projects`
Queries full project catalog array list.
* **Response Shape (`200 OK`):**
  ```json
  [
    {
      "id": 1,
      "title": "Smart Water Monitoring System",
      "description": "An IoT flow solution leveraging ESP32 microchips.",
      "image": "https://images.unsplash.com/...",
      "category": "IoT Development",
      "technologies": ["React", "Express", "ESP32", "C++"],
      "githubUrl": "https://github.com/...",
      "demoUrl": "https://...",
      "createdAt": "2026-06-08T18:20:00Z"
    }
  ]
  ```

#### `POST /api/projects` *(Requires Auth)*
Inserts a new portfolio showcase project.
* **Payload Structure:**
  ```json
  {
    "title": "New Ride Taxi Booking App",
    "description": "Modular ride tracking application built natively.",
    "category": "Full-Stack Development",
    "technologies": "Next.js, Tailwind, Postgres",
    "image": "https://cdn.example.org/project.jpg",
    "githubUrl": "https://github.com/...",
    "demoUrl": "https://..."
  }
  ```
* **Success Response (`250 OK`):** Returns `{ "success": true, "project": { ... } }`

#### `PATCH /api/projects/:id` *(Requires Auth)*
Partially updates specific attributes of an engineering project.

#### `DELETE /api/projects/:id` *(Requires Auth)*
Deletes an active showcase project from index arrays.

---

### 3. Core Service Offerings Catalogue
Exposes competencies in IoT, web, and infrastructure engineering.

#### `GET /api/services`
Retrieves pre-loaded categories, descriptions, and structural listings of sub-offered categories.

---

### 4. Blog Posts CMS Protocol
Enables drafting, querying, and updating interactive tech articles.

#### `GET /api/blog`
Retrieves array list of all current technical articles.

#### `POST /api/blog` *(Requires Auth)*
Creates a new tech article entry.
* **Payload Structure:**
  ```json
  {
    "title": "WebSockets in Embedded IoT",
    "content": "Comprehensive deep-dive on low-jitter Espressif sockets...",
    "category": "IoT Development",
    "image": "https://cdn.example.org/hero.jpg"
  }
  ```

#### `PATCH /api/blog/:id` & `DELETE /api/blog/:id` *(Requires Auth)*
Updates content parameters or deletes blog posts entries.

---

### 5. Client Testimonials
Social proof reviews for client satisfaction indices.

#### `GET /api/testimonials`
Provides client ratings and feedback review items.

---

### 6. Visitor Lead Contact Messages
Synchronizes client requests, routing alerts to administration registers.

#### `POST /api/contact`
Inserts a message block and records data arrays into structural disk parameters.
* **Payload Structure:**
  ```json
  {
    "name": "Abel Demeke",
    "email": "abel.d@gmail.com",
    "phone": "+251911223344",
    "subject": "SaaS Consultation",
    "message": "Hi Legese, let us discuss a web dashboard project."
  }
  ```
* **Success Response (`200 OK`):**
  ```json
  {
    "success": true,
    "message": "Message sent and stored inside active database successfully."
  }
  ```
* **Alert Triggering:** Console alerts output standard email simulated headers on message arrival:
  `[EMAIL SEND] To legesetsegaye41@gmail.com | Subject: New Portfolio Message from Abel Demeke`

#### `GET /api/messages` *(Requires Auth)*
Queries index registries of submitted visitor leads.

#### `PATCH /api/messages/:id` *(Requires Auth)*
Sets message status to mark files as read or archival items:
* **Payload:** `{ "status": "read" }` or `{ "status": "archived" }`

#### `DELETE /api/messages/:id` *(Requires Auth)*
Removes specific visitor entries permanently.

---

### 7. Administrative Bulletin Notices
Enables deploying high-criticality banners and systems state change notices.

#### `GET /api/alerts`
Queries active bulletins and notices.

#### `POST /api/alerts` / `PATCH /api/alerts/:id` / `DELETE /api/alerts/:id` *(Requires Auth)*
Enables injecting, toggling toggles (active true/false), or deleting dynamic top notice headers.

---

## Input Sanitation & Security Hardening
1. **Password Encryption:** Salted cryptographic hex SHA-256 strings prevents plain-text exposures.
2. **Payload Limitation:** Inbound express requests are locked to `< 50mb` parsing payloads to prevent denial of service (DoS) memory floods.
3. **CORS Protocol:** Cross-Origin Resource Sharing is enabled natively to restrict access to trusted origins.
4. **SQL Injection Protection:** Queries mapped via arrays avoid procedural string injections.
