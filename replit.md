# Layer Zero

## Overview

Layer Zero is a premium, minimalist institutional website for a platform company focused on ecosystem growth, regulation, policy design, and sector-building for Web3, digital assets, AI, and emerging technologies. The platform works with governments, regulators, institutions, and ecosystem builders.

The design philosophy emphasizes premium institutional aesthetics with a calm, authoritative, and understated tone. The visual identity uses the brand color palette: dark near-black backgrounds, burnt orange accent color, white headings, and warm cream secondary text. It avoids crypto aesthetics and neon colors.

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
- **Color Palette**: Dark near-black background (HSL 20 10% 7%), burnt orange accent (HSL 17 82% 53%), white text, warm cream secondary text (white/55-65 opacity)
- **Typography**: Inter font family with strong hierarchy (text-[4.5rem] to text-xs)
- **Spacing**: Generous spacing using Tailwind's spacing scale with generous section padding (py-24 to py-48)
- **Components**: Custom-themed shadcn/ui components with CSS variables for theming
- **Cards**: Semi-transparent white backgrounds (bg-white/[0.02]) with subtle borders (border-white/[0.06]) and orange hover accents
- **Icons**: Lucide React icons used throughout for visual hierarchy
- **Mobile Navigation**: Hamburger menu with animated slide-down panel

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