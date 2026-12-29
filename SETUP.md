# Setup Guide

This guide covers local setup, environment variables, monorepo commands, and deployment for the Portl monorepo.

## Prerequisites

- **Node.js**: `>= 22.13.0`
- **pnpm**: `9.0.0` (`corepack enable` or `npm i -g pnpm@9`)
- **MongoDB**: Local MongoDB instance or [MongoDB Atlas](https://www.mongodb.com/atlas) URI
- **Mobile development (optional)**: Android Studio / Xcode or Expo Go

## 1. Install Dependencies

Run from the repository root:

```sh
pnpm install
```

## 2. Configure Environment Variables

### Backend API (`apps/api/.env`)

Create `apps/api/.env` with:

```env
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-jwt-secret
PORT=3000

# Optional: comma-separated extra CORS origins & Swagger server URL
CORS_ORIGINS=http://localhost:3000,http://localhost:3001
API_SERVER=http://localhost:3000

# SMTP (email verification / notifications)
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-pass
SMTP_FROM=noreply@example.com

# ImageKit (media uploads)
IMAGEKIT_PUBLIC_KEY=your-public-key
IMAGEKIT_PRIVATE_KEY=your-private-key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your-id

# Firebase Admin (push notifications)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

### Web App (`apps/web/.env`)

Copy `apps/web/.env.example` to `apps/web/.env`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1

# Optional: override mobile app download links on /download
# NEXT_PUBLIC_ANDROID_APK_URL=
# NEXT_PUBLIC_PLAY_STORE_URL=
# NEXT_PUBLIC_IOS_APP_URL=
```

### Mobile App (`apps/mobile/.env`)

Copy `apps/mobile/.env.example` to `apps/mobile/.env` (use your machine's LAN IP when testing on a physical device):

```env
EXPO_PUBLIC_API_URL=http://localhost:3000/api/v1
```

## 3. Monorepo Commands

All core tasks run through Turborepo from the repository root:

### Development

Start all workspaces in watch mode:

```sh
pnpm run dev
```

Or run a specific app:

```sh
pnpm run dev --filter=api
pnpm run dev --filter=web
pnpm run dev --filter=mobile
```

### Build

Build all packages and apps (respecting workspace dependency order):

```sh
pnpm run build
```

Or build a single app and its workspace dependencies:

```sh
pnpm turbo run build --filter=api
pnpm turbo run build --filter=web
```

### Type Checking, Linting & Formatting

```sh
pnpm run check-types
pnpm run lint
pnpm run format
```

## 4. Deployment (Vercel)

Both `apps/api` and `apps/web` include `vercel.json` configurations for deploying from the monorepo root:

- **API (`apps/api`)**: Set Root Directory to `apps/api`. Serverless entrypoint is at `apps/api/api/index.ts`, with rewrites in `apps/api/vercel.json`.
- **Web (`apps/web`)**: Set Root Directory to `apps/web`. Configure `NEXT_PUBLIC_API_URL` to point to your deployed API (`https://<your-api>.vercel.app/api/v1`).
