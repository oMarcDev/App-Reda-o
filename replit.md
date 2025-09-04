# Overview

This is a Brazilian Portuguese essay writing application called "Redação Nota 1000" designed to help students master the ENEM essay format. The application provides a comprehensive learning platform with interactive features including dashboard analytics, writing guides, essay editor with AI feedback, and practice exercises. It features a modern dark theme with purple accent colors and gamification elements to motivate users.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built using React with TypeScript and follows a modern component-based architecture:

- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming, configured for dark mode with purple/black color scheme
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible components
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture

The backend uses a Node.js Express server with TypeScript:

- **Runtime**: Node.js with ES modules
- **Framework**: Express.js with TypeScript for API routes
- **API Pattern**: RESTful API design with structured error handling
- **Development**: Hot reloading via Vite integration in development mode
- **Build Process**: ESBuild for server bundling in production

## Data Storage

The application uses Drizzle ORM with PostgreSQL:

- **Database**: PostgreSQL (configured for Neon Database)
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Fallback**: In-memory storage implementation for development/demo purposes

Key database tables include:
- `users`: User profiles with gamification data (XP, level, study streak)
- `essays`: User essays with content, scores, and feedback
- `achievements`: Gamification system for user motivation
- `topics`: Essay topics categorized by subject area

## Key Features Architecture

- **Gamification System**: XP points, levels, achievements, and study streaks to motivate users
- **Essay Editor**: Rich text editing with real-time word count and AI feedback integration
- **Dashboard Analytics**: Progress tracking with skill breakdowns and visual progress indicators
- **Practice System**: Structured exercises with timed challenges and difficulty levels
- **Guide System**: Educational content with examples and best practices

# External Dependencies

## Frontend Dependencies

- **UI Framework**: React with ReactDOM for rendering
- **UI Components**: Extensive Radix UI component library for accessibility
- **Styling**: Tailwind CSS with PostCSS processing
- **Icons**: Font Awesome icons for consistent iconography
- **State Management**: TanStack React Query for server state
- **Form Handling**: React Hook Form with Zod validation
- **Typography**: Google Fonts (Inter) for modern typography
- **Utilities**: clsx, class-variance-authority for conditional styling

## Backend Dependencies

- **Database**: Neon Database (PostgreSQL) as primary database provider
- **ORM**: Drizzle ORM with Drizzle Kit for schema management
- **Server**: Express.js with TypeScript support
- **Development**: tsx for TypeScript execution, Vite for development server

## Development Tools

- **Build Tool**: Vite with React plugin for fast development
- **TypeScript**: Full TypeScript support across frontend and server
- **Development Environment**: Replit-specific plugins for cloud development
- **Code Quality**: ESLint configuration (implied by TypeScript setup)

The application is configured for deployment on Replit with specific plugins for cloud development and runtime error handling.