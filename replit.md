# Rafeeq - رفيق

## Overview

Rafeeq (رفيق) is a bilingual Arabic/English healthcare platform designed to support children with cerebral palsy and their families. The application connects parents with medical specialists (physical therapists, speech therapists, occupational therapists, nutritionists) for appointments, exercise tracking, medical reports, and AI-powered health assistance.

The platform serves two primary user types:
- **Parents**: Manage their children's therapy schedules, track exercises, view medical reports, and communicate with specialists
- **Specialists**: Manage patient caseloads, schedule appointments, create medical reports, and communicate with families

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state
- **UI Components**: shadcn/ui with Radix UI primitives (New York style)
- **Styling**: Tailwind CSS v4 with custom CSS variables for theming
- **Font**: Tajawal (Arabic-optimized Google Font)
- **Direction**: RTL (Right-to-Left) layout for Arabic language support

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ESM modules
- **API Pattern**: RESTful API endpoints under `/api/*`
- **Build Tool**: esbuild for server bundling, Vite for client

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Migrations**: Drizzle Kit with `db:push` command
- **Session Storage**: connect-pg-simple for PostgreSQL-backed sessions

### Authentication
- **Method**: Custom email/password authentication with bcrypt
- **Storage**: Client-side localStorage for session persistence
- **Context**: React Context API via AuthProvider
- **User Types**: Enum-based (`parent`, `specialist`)

### Key Design Patterns
- **Monorepo Structure**: Client (`client/`), server (`server/`), and shared code (`shared/`)
- **Path Aliases**: `@/` for client source, `@shared/` for shared code
- **Type Safety**: Drizzle-zod for schema-to-validation integration
- **API Client**: Custom fetch wrapper with React Query integration

### Database Schema (Core Tables)
- `users` - Base user accounts with type differentiation
- `specialists` - Extended profile for medical professionals
- `children` - Patient records linked to parent users
- `appointments` - Scheduling between specialists and patients
- `exercises` - Exercise library with assignments
- `medical_reports` - Clinical documentation
- `messages` - Communication system
- `payments` / `subscriptions` - Billing management

## External Dependencies

### Database
- **PostgreSQL**: Primary database (requires `DATABASE_URL` environment variable)
- **Drizzle ORM**: Type-safe database queries and migrations

### UI Libraries
- **Radix UI**: Full suite of accessible component primitives
- **Lucide React**: Icon library
- **cmdk**: Command palette component
- **date-fns**: Date manipulation utilities

### Authentication & Security
- **bcrypt**: Password hashing
- **express-session**: Session management
- **connect-pg-simple**: PostgreSQL session store

### Development Tools
- **Vite**: Development server with HMR
- **Replit Plugins**: Cartographer, dev banner, runtime error overlay

### Potential Integrations (Dependencies Present)
- **OpenAI / Google Generative AI**: AI chat assistant functionality
- **Stripe**: Payment processing
- **Nodemailer**: Email notifications
- **Multer**: File upload handling