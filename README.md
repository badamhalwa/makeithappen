# Make It Happen

A secure, full-stack web application for mutual-crush matching and chat.

## Tech Stack
- **Frontend**: Next.js 14, Tailwind CSS, Zustand, Socket.IO Client.
- **Backend**: NestJS, Prisma, PostgreSQL, Socket.IO, Passport JWT.

## Setup

### Prerequisites
- Node.js (v18+)
- PostgreSQL (Running locally or via Docker)

### Backend (`/server`)
1. Navigate to `/server`:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment:
   - Copy `.env.example` to `.env`.
   - Update `DATABASE_URL` with your Postgres credentials.
   - Set `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET`.
4. Run Migrations (Seed):
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   npx prisma db seed
   ```
5. Start Server:
   ```bash
   npm run start:dev
   ```
   Server runs on `http://localhost:3001`.

### Frontend (`/client`)
1. Navigate to `/client`:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start Client:
   ```bash
   npm run dev
   ```
   Client runs on `http://localhost:3000`.

## Features
- **Auth**: Register/Login with Email/Password.
- **Discover**: Browse users, mark "Crush".
- **Matching**: Mutual crushes trigger a Match.
- **Chat**: Real-time messaging with matched users.
- **Profile**: Update Bio, Photo, Privacy.

## Notes
- Instagram OAuth is stubbed (requires valid Client ID).
- Email notifications are implemented via service logic but require SMTP configuration.
