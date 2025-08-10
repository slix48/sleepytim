# SleepWell - Science-Based Sleep Optimization Platform

## Overview

SleepWell is a comprehensive science-based sleep optimization application that guides users from pre-bedtime routines to optimal sleep environments to smart morning alarms and structured routines. The platform provides personalized sleep schedules, environment optimization, progress tracking, and morning routines, all backed by peer-reviewed scientific research with citations throughout. The application features evidence-based guidance on light exposure, screen use, caffeine timing, sleep environment setup (60-67°F optimal temperature), smart alarms that wake during light sleep phases, and morning routine coaching with scientific backing.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with custom sleep-themed color variables and dark mode support
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers

### Backend Architecture
- **Runtime**: Node.js with Express.js server
- **API Design**: RESTful API with structured route handling
- **Data Layer**: Drizzle ORM with PostgreSQL database
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Error Handling**: Centralized error middleware with structured logging

### Data Storage Solutions
- **Primary Database**: PostgreSQL via Neon Database (@neondatabase/serverless)
- **ORM**: Drizzle ORM with migrations support
- **Schema Design**: Four main entities - users, sleep logs, environment logs, and morning routine logs
- **Session Storage**: PostgreSQL-based session store for user authentication state

### Development and Build Pipeline
- **Development Server**: Vite with hot module replacement and runtime error overlays
- **Build Process**: Vite for frontend bundling, esbuild for server compilation
- **Type Safety**: Full TypeScript coverage across client, server, and shared modules
- **Path Aliases**: Configured for clean imports (@/, @shared/, @assets/)

### API Structure
The application follows a resource-based API design:
- User management endpoints for profile and preferences
- Sleep logging endpoints for tracking sleep data with date-based queries
- Environment logging for room conditions and optimization
- Morning routine tracking for habit formation
- Standardized error responses and request/response logging

### Authentication and Authorization
- Session-based authentication using Express sessions
- Default user approach for demo/development purposes
- Secure session storage in PostgreSQL with configurable expiration

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database connectivity for serverless environments
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Database migration and schema management tools

### UI and Styling Dependencies
- **@radix-ui/react-***: Comprehensive set of accessible UI primitives
- **tailwindcss**: Utility-first CSS framework with custom theming
- **class-variance-authority**: Type-safe variant API for component styling
- **lucide-react**: Icon library for consistent iconography

### State Management and Data Fetching
- **@tanstack/react-query**: Server state management with caching and synchronization
- **wouter**: Lightweight routing solution for React applications

### Development and Build Tools
- **vite**: Fast build tool with development server and hot reload
- **typescript**: Type safety across the entire application
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Development tooling for Replit environment

### Form and Validation
- **react-hook-form**: Performant form library with validation
- **zod**: Schema validation for type-safe data handling
- **drizzle-zod**: Integration between Drizzle ORM and Zod validation

### Date and Time Handling
- **date-fns**: Utility library for date manipulation and formatting

### Additional Utilities
- **clsx** and **tailwind-merge**: Conditional CSS class handling
- **nanoid**: Unique ID generation for application entities

## Key Features Implemented

### Pre-Sleep Checklist
- Timed actions for 2 hours, 1 hour, and 30 minutes before bed
- Science-based guidance on caffeine cut-off (6+ hours), blue light reduction, exercise timing
- Citations from Harvard Health, Sleep Medicine Reviews, and Nutrients Journal

### Smart Alarm System
- Wake during optimal sleep phases within chosen time windows
- Light sleep and REM cycle targeting for refreshing wake-ups
- Multiple gentle alarm sounds with gradual volume increase
- Scientific backing from Sleep Medicine Research

### Environment Optimization
- Temperature recommendations (60-67°F/15.6-19.4°C optimal range)
- Blue light exposure management with scientific citations
- Noise level control (<30dB ideal) with white/pink noise recommendations
- Humidity control (40-60% optimal) with scientific explanations

### Morning Routine Coaching
- Sunlight exposure guidance (15-20 minutes for circadian regulation)
- Hydration tracking (16-20 oz water to combat overnight dehydration)
- Gentle movement and mindfulness practices
- Each activity backed by peer-reviewed research

### Educational Content
- Sleep myths vs facts with scientific citations
- Learn more resources from National Sleep Foundation, CDC, Stanford
- Progressive disclosure of scientific information throughout the app

### 90-Minute Sleep Cycle Calculations
- Optimal bedtime calculations based on wake time goals
- Sleep cycle visualization showing Deep, REM, and Light phases
- Smart alarm windows aligned with natural sleep rhythms