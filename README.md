# SmartDesk AI - AI-Powered Customer Support System

Production-ready backend API for an AI customer support bot using Node.js, Express, MongoDB, JWT auth, and Google Gemini.

## Tech Stack

- Backend: Node.js + Express.js
- Database: MongoDB + Mongoose
- AI: Google Gemini API
- Auth: JWT + bcrypt
- Deployment: Railway

## Folder Structure

```text
src/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── services/
├── utils/
├── app.js
└── index.js
```

## Core Features

- Register/Login with hashed passwords
- Access token + refresh token flow
- Conversation creation and session storage
- AI support responses with last 10 messages as memory context
- Full conversation history in MongoDB
- Auto-generated conversation titles from first user message
- Input validation + proper status codes
- Global request rate limiting
- Swagger docs at `/api/docs`

## Environment Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create `.env` from sample:
   ```bash
   cp .env.example .env
   ```
3. Fill variables:
   - `PORT`
   - `MONGO_URI`
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN`
   - `REFRESH_TOKEN_EXPIRES_IN`
   - `GEMINI_API_KEY`

## Run Locally

```bash
npm run dev
```

Server:
- API root: `GET /`
- Swagger docs: `GET /api/docs`

## API Endpoints

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/refresh`
- `POST /api/auth/logout`

### Conversations (JWT required)

- `POST /api/conversations/new`
- `POST /api/conversations/:id/message`
- `GET /api/conversations/:id/history`
- `GET /api/conversations/all`

## Testing Instructions

Run tests:

```bash
npm test
```

Included:
- Auth integration tests with `jest + supertest`
- In-memory MongoDB for isolated test runs

Manual API testing flow (Postman/Thunder Client):
1. Register user
2. Login user
3. Create conversation
4. Send message
5. Fetch history
6. List all conversations

## Railway Deployment

1. Push project to GitHub.
2. Create new Railway project from repo.
3. Add environment variables from `.env.example`.
4. Railway automatically runs:
   - `npm install`
   - `npm start`
5. Verify deployment:
   - `GET /`
   - `GET /api/docs`

## Production Notes

- Keep `JWT_SECRET` strong and private.
- Never commit `.env`.
- Use MongoDB Atlas IP/network rules for production.
- Add frontend + role-based support agent dashboards as next portfolio step.
