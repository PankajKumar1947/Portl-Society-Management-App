# Portl — Society Management Platform

Portl is a mobile-first society management platform that streamlines daily operations for **residents**, **security guards**, and **society admins** in one place—replacing fragmented gate logs and WhatsApp groups with a unified, role-aware experience.

## Live Links

- **Web App**: <a href="https://portl-society.vercel.app" target="_blank" rel="noopener noreferrer">https://portl-society.vercel.app</a>
- **Download Mobile App**: <a href="https://portl-society.vercel.app/download" target="_blank" rel="noopener noreferrer">https://portl-society.vercel.app/download</a>
- **API**: <a href="https://portl-api.vercel.app" target="_blank" rel="noopener noreferrer">https://portl-api.vercel.app</a>
- **API Docs (Swagger)**: <a href="https://portl-api.vercel.app/docs" target="_blank" rel="noopener noreferrer">https://portl-api.vercel.app/docs</a>

## Key Features

- **Visitor Management & Gate Passes**: Guards register walk-in or pre-approved visitors, residents approve or decline in real time, and every entry/exit is logged with an audit trail and QR verification.
- **Role-Based Workspaces**: Dedicated workflows for **Society Admins**, **Residents**, and **Security Guards** (`apps/web` & `apps/mobile`).
- **Society Structure**: Manage societies, towers, flats, residents, vehicles, and security guards.
- **Amenity Booking**: Configure amenities, slot timings, and capacities; residents book slots and admins verify payments.
- **Notice Board & Polls**: Broadcast targeted notices to residents, guards, or everyone, and run live society polls.
- **Helpdesk & Complaints**: Raise tickets or complaints with attachments, categories, staff assignment, status tracking, and comments.
- **Community Socials & Notifications**: Society feed posts and push/in-app notifications via Firebase.

## Monorepo Architecture

Portl is organized as a [Turborepo](https://turborepo.dev/) + `pnpm` workspace monorepo:

### Apps (`apps/*`)
- **`apps/api`**: [NestJS](https://nestjs.com/) REST API (Mongoose/MongoDB, Zod validation via `nestjs-zod`, JWT auth, Swagger OpenAPI docs, ImageKit media uploads, Nodemailer SMTP, Firebase Admin).
- **`apps/web`**: [Next.js 16](https://nextjs.org/) web app (App Router, Turbopack, Tailwind CSS v4, shadcn/ui, React Hook Form, TanStack Query & Table).
- **`apps/mobile`**: [Expo](https://expo.dev/) React Native mobile app (Expo Router, Camera/QR scanning, push notifications, native Android/iOS builds).

### Shared Packages (`packages/*`)
- **`@repo/schema`**: Shared [Zod](https://zod.dev/) validation schemas and TypeScript types.
- **`@repo/api-client`**: Shared Axios client and typed REST endpoint functions.
- **`@repo/operations`**: Shared TanStack React Query hooks (queries and mutations).
- **`@repo/ui`**: Shared UI components.
- **`@repo/eslint-config`**: Shared ESLint configurations.
- **`@repo/typescript-config`**: Shared TypeScript compiler configurations.

## Getting Started

For prerequisites, environment variables, local development commands, and deployment instructions, see **[SETUP.md](./SETUP.md)**.
