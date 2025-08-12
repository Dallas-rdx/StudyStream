# StudyHub - Educational Content Management Platform

## Overview

StudyHub is a modern educational content management platform built for sharing study resources and educational materials. The application allows users to browse categorized educational content, interact with posts through likes and comments, and provides an admin interface for content management. It features a responsive design with dark/light theme support and focuses on providing an excellent user experience for students seeking quality educational resources.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The frontend is built using React with TypeScript, following a modern component-based architecture:

- **Component Library**: Uses Radix UI primitives with shadcn/ui for consistent, accessible UI components
- **Styling**: Tailwind CSS for utility-first styling with CSS custom properties for theme variables
- **State Management**: React Query (TanStack Query) for server state management with custom query client configuration
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Theme System**: Custom theme provider supporting light/dark modes with localStorage persistence

### Backend Architecture
The backend follows a REST API pattern built with Express.js:

- **Server Framework**: Express.js with TypeScript for type safety
- **API Structure**: RESTful endpoints organized in `/api` routes for categories, posts, tags, and comments
- **File Uploads**: Multer middleware for handling file attachments with type and size restrictions
- **Storage Layer**: Abstract storage interface allowing for different storage implementations
- **Development Setup**: Vite integration for hot module replacement in development
- **Error Handling**: Centralized error handling middleware with structured error responses

### Database Design
The application uses PostgreSQL with Drizzle ORM:

- **Schema Definition**: Type-safe database schema using Drizzle with automatic TypeScript type generation
- **Tables**: Categories, posts, tags, and comments with proper relationships
- **Validation**: Zod schemas for runtime validation matching database constraints
- **Migration System**: Drizzle Kit for database migrations and schema management

### Authentication & Authorization
Currently implements a basic structure without complex authentication:

- **Session Management**: Uses connect-pg-simple for PostgreSQL-backed sessions
- **Admin Access**: Simple admin interface for content management
- **Security**: Basic file upload restrictions and content moderation flags

### Content Management Features
- **Categorization**: Posts organized by categories with color-coded icons
- **Tagging System**: Flexible tagging for cross-category content discovery
- **Rich Content**: Support for text content, images, and downloadable resources
- **Engagement**: Like system and comment functionality with moderation
- **Analytics**: View tracking and engagement metrics

## External Dependencies

### Database & Storage
- **Neon Database**: Serverless PostgreSQL database using @neondatabase/serverless
- **Drizzle ORM**: Type-safe database toolkit for schema management and queries

### UI & Styling
- **Radix UI**: Comprehensive set of accessible React components
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Modern icon library for consistent iconography

### Development & Build Tools
- **Vite**: Fast build tool and development server
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with autoprefixer

### Utility Libraries
- **React Query**: Server state management and caching
- **React Hook Form**: Performant form handling with validation
- **Zod**: TypeScript-first schema validation
- **Date-fns**: Modern date utility library
- **Class Variance Authority**: Utility for creating consistent component variants