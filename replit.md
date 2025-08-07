# DiscoverMail - Newsletter Discovery Platform

## Overview

DiscoverMail is a full-stack web application that helps users discover personalized newsletter recommendations based on their interests. The platform features a comprehensive newsletter database with user reviews, preference-based filtering, and subscription management. Built as a modern single-page application with React frontend and Express backend, it provides an intuitive interface for browsing, reviewing, and subscribing to newsletters across various categories.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite for development and bundling
- **UI Library**: Shadcn/UI components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Data Storage**: In-memory storage with interface for future database integration
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)

### Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Five main entities:
  - `newsletters`: Core newsletter data with ratings and subscriber counts
  - `preferences`: User interest categories for personalization
  - `reviews`: User reviews and ratings for newsletters
  - `testimonials`: Platform testimonials and feedback
  - `subscriptions`: User subscription data with email and preferences
- **Migration Strategy**: Drizzle Kit for schema migrations

### Development Workflow
- **Build System**: Vite for frontend, esbuild for backend production builds
- **Type Safety**: Shared TypeScript types between frontend and backend
- **Development Server**: Hot reload with Vite middleware integration
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)

### Component Architecture
- **Design System**: Consistent UI components with variant-based styling
- **Layout Strategy**: Responsive design with mobile-first approach
- **Icon System**: Font Awesome icons for visual consistency
- **Accessibility**: ARIA compliant components through Radix UI

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18 with React DOM, React Hook Form for forms
- **Build Tools**: Vite for development, esbuild for production builds
- **TypeScript**: Full TypeScript implementation across the stack

### UI and Styling
- **Component Library**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS with PostCSS processing
- **Icons**: Font Awesome for iconography
- **Animations**: CSS transitions and Tailwind animation utilities

### Database and ORM
- **Database**: PostgreSQL (configured via DATABASE_URL environment variable)
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Connection**: Neon Database serverless driver for PostgreSQL connections
- **Session Storage**: PostgreSQL session store for Express sessions

### Development Tools
- **Validation**: Zod for runtime type validation and schema generation
- **Date Handling**: date-fns for date manipulation and formatting
- **State Management**: TanStack Query for server state caching and synchronization
- **Routing**: Wouter for lightweight client-side routing

### Backend Infrastructure
- **Server**: Express.js with TypeScript
- **CORS and Security**: Standard Express middleware for request handling
- **Session Management**: Express sessions with PostgreSQL backend
- **Development**: tsx for TypeScript execution in development

### Replit Integration
- **Development**: Replit-specific plugins for enhanced development experience
- **Error Handling**: Runtime error overlay for development debugging
- **Cartographer**: Replit's code mapping tool for better development experience