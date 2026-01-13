# Layer Zero

## Overview

Layer Zero is a premium, minimalist institutional website for a platform company focused on ecosystem growth, regulation, policy design, and sector-building for Web3, digital assets, AI, and emerging technologies. The platform works with governments, regulators, institutions, and ecosystem builders.

The design philosophy emphasizes Apple-level minimalism with a calm, authoritative, and understated tone. The visual identity avoids crypto aesthetics, gradients, and neon colors in favor of abundant white space, precise typography, and subtle motion.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state and data fetching
- **Styling**: Tailwind CSS with custom design tokens for the Layer Zero aesthetic
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Animations**: Framer Motion for subtle, elegant animations

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **API Structure**: RESTful endpoints prefixed with `/api`
- **Build Process**: Custom esbuild script for production bundling with selective dependency bundling

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` for shared type definitions
- **Migrations**: Drizzle Kit for database migrations stored in `/migrations`
- **Storage Pattern**: Abstract storage interface (`IStorage`) with in-memory implementation for development

### Project Structure
```
├── client/           # React frontend application
│   ├── src/
│   │   ├── components/ui/  # shadcn/ui components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom React hooks
│   │   └── lib/            # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Data access layer
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared types and schemas
└── migrations/       # Database migrations
```

### Design System
- **Color Palette**: Off-white background (#FAFAF9), near-black text (#1A1A1A), muted graphite accents
- **Typography**: Inter font family with strong hierarchy (text-6xl to text-sm)
- **Spacing**: Generous white space using Tailwind's spacing scale (8, 12, 16, 20, 24, 32)
- **Components**: Custom-themed shadcn/ui components with CSS variables for theming

## External Dependencies

### Database
- **PostgreSQL**: Primary database (configured via `DATABASE_URL` environment variable)
- **Drizzle ORM**: Type-safe database queries and schema management

### UI Libraries
- **Radix UI**: Accessible, unstyled component primitives (dialog, dropdown, tabs, etc.)
- **Framer Motion**: Animation library for smooth transitions
- **Embla Carousel**: Carousel functionality
- **React Day Picker**: Calendar component
- **cmdk**: Command palette component

### Development Tools
- **Vite**: Development server with HMR
- **Replit Plugins**: Development banner, cartographer, and runtime error overlay for Replit environment
- **esbuild**: Production bundling for server code

### Form & Validation
- **React Hook Form**: Form state management
- **Zod**: Schema validation
- **drizzle-zod**: Integration between Drizzle schemas and Zod validation