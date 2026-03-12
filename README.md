# Mentorship Platform Backend API

A RESTful backend API for a mentorship platform connecting parents, students, and mentors. Built with Node.js, Express, PostgreSQL, and Groq LLM integration.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** PostgreSQL
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcrypt
- **LLM Integration:** Groq API (llama-3.3-70b-versatile)

## Features

- Role-based authentication (parent / mentor)
- Student profile management
- Lesson creation and browsing
- Session booking system
- AI-powered text summarization via Groq LLM

## Getting Started

### Prerequisites

- Node.js v18+
- PostgreSQL 15
- Groq API key (free at console.groq.com)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Shrivardhan7/mentorship-api.git
cd mentorship-api
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```
Then fill in your values in `.env`.

4. Run database migrations:
```bash
npm run db:migrate
```

5. Start the development server:
```bash
npm run dev
```

The API will be running at `http://localhost:3000`

## API Endpoints

### Auth
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /auth/signup | Register a new user | Public |
| POST | /auth/login | Login and get JWT token | Public |
| GET | /me | Get current user info | Authenticated |

### Students
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /students | Add a student | Parent only |
| GET | /students | List all students | Authenticated |

### Lessons
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /lessons | Create a lesson | Mentor only |
| GET | /lessons | List all lessons | Authenticated |

### Bookings
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /bookings | Book a lesson | Parent only |

### Sessions
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /sessions | Create a session | Mentor only |
| GET | /lessons/:id/sessions | Get sessions for a lesson | Authenticated |

### LLM
| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | /llm/summarize | Summarize text using AI | Authenticated |

## Example Request

### Signup
```bash
curl -X POST http://localhost:3000/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com","password":"password123","role":"parent"}'
```

### Summarize
```bash
curl -X POST http://localhost:3000/llm/summarize \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"text":"Your long text to summarize here..."}'
```

## Assumptions

- Users have predefined roles (parent or mentor)
- Parents manage students and bookings
- Mentors create lessons and sessions
- AI summarization requires minimum input length of 50 characters
- Authentication is required for all protected routes
- A parent can have multiple students
- A mentor can create multiple lessons and sessions

## Design Decisions

### Architecture
A layered architecture was used:
- **Routes** → define endpoints and map to controllers
- **Controllers** → handle HTTP requests and responses
- **Services** → contain business logic
- **Models** → handle database queries

This improves maintainability and separation of concerns, making each layer independently testable.

### Authentication
JWT was chosen for stateless authentication — the server does not need to store sessions. Tokens are signed with a secret key and verified on every protected request via middleware. Passwords are hashed using bcrypt before storage.

### LLM Integration
Input validation was added before calling the Groq API to:
- Avoid empty or too-short inputs (minimum 50 characters)
- Control API usage and avoid unnecessary costs
- Ensure consistent and meaningful output

### Error Handling
A central error middleware was implemented to standardize all error responses across the API, returning consistent JSON with error messages and status codes.

### Security
Environment variables are used for all sensitive values:
- Database credentials
- JWT secret
- LLM API key

The `.env` file is excluded from the repository via `.gitignore`. A `.env.example` file is provided as a template.

## Possible Improvements

If extended further:

- Refresh token authentication
- Rate limiting on API endpoints
- API documentation using Swagger
- Unit and integration tests using Jest
- Docker deployment setup
- Logging and monitoring integration

These were not included due to assignment scope.

## Environment Variables

See `.env.example` for all required environment variables.

## Author

Shrivardhan Jadhav
Backend Developer Candidate

## License

MIT
