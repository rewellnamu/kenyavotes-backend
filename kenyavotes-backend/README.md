# KenyaVotes Backend

Node.js + Express + MongoDB backend for a Kenya civic bill transparency and voting platform.

## Features
- JWT auth with roles: citizen, mp, admin
- Bills CRUD (MP/Admin), Votes, Comments
- Notifications
- Socket.io live updates
- AI summary hook (stub)

## Quick Start
```bash
npm install
cp .env.example .env  # then edit values
npm run dev
```

## Test
Use Postman or curl to hit `/api/auth/register`, `/api/auth/login`, then create a bill with the token.
