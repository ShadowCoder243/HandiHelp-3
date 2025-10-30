# HederaSoutien - Blockchain-Powered Social Support Platform

## Overview

HederaSoutien is a social support platform that connects people with disabilities to partners (associations, companies, individuals) through blockchain-verified donations and aid tracking. The platform uses the Hedera blockchain for transparent transaction tracking and NFT badges to gamify and verify support contributions. It features dual user experiences - one for people with disabilities to express needs and receive help, and another for partners to discover needs and provide support.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing (alternative to React Router)
- TanStack Query (React Query) for server state management

**UI Component System**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design system
- Component style: "new-york" variant with custom accessibility features
- Design philosophy: Material Design principles with humanitarian warmth

**State Management Strategy**
- AppContext: Global application state (user, needs, donations, NFTs, transactions, messages)
- AccessibilityContext: Accessibility preferences (font size, high contrast, screen reader)
- localStorage for data persistence in development (simulates backend)
- React Query for API state management (prepared for future backend integration)

**Accessibility-First Design**
- Dynamic font sizing (12px-24px adjustable range)
- High contrast mode toggle
- Screen reader support with text-to-speech integration
- ARIA labels and semantic HTML throughout
- Persistent accessibility preferences in localStorage

**Routing Structure**
- `/` - Public homepage with hero section and platform statistics
- `/login/handicapped` & `/register/handicapped` - Authentication for people with disabilities
- `/login/partner` & `/register/partner` - Authentication for partners with type selection
- `/dashboard/handicapped` - Need management, NFT collection, transaction history
- `/dashboard/partner` - Need discovery, donation management, impact tracking

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for REST API endpoints
- Current implementation uses in-memory storage (MemStorage class)
- Modular storage interface (IStorage) designed for easy database integration

**Development Environment**
- Vite middleware mode for seamless HMR in development
- Custom logging system tracking API requests and responses
- Raw body preservation for webhook verification readiness

**Data Models**
The platform defines comprehensive TypeScript types and Zod schemas for:
- Users (handicapped/partner with subtypes)
- Needs (financial/material/volunteer with urgency levels)
- Donations (with blockchain transaction tracking)
- NFTs (badge system with rarity tiers: common/rare/epic/legendary)
- Transactions (donation/receipt/transfer with status tracking)
- Messages (for user communication)

All schemas include validation rules for data integrity and are shared between frontend and backend via the `/shared` directory.

**Current Storage Approach**
- In-memory Map-based storage for rapid prototyping
- Seed data initialization for demo purposes
- Designed to swap to PostgreSQL/Drizzle ORM without frontend changes

### Data Storage Solutions

**Planned Database Integration**
- Drizzle ORM configured for PostgreSQL (see drizzle.config.ts)
- Neon serverless PostgreSQL driver included in dependencies
- Schema definitions in `/shared/schema.ts` using Zod for validation
- Migration system ready via `db:push` script

**Current Temporary Storage**
- localStorage for frontend data persistence
- MemStorage class implementing IStorage interface
- Seeded demo data with realistic user scenarios:
  - Pre-configured handicapped users (Marie, Pierre)
  - Partner organizations (associations, companies)
  - Sample needs with various urgency levels
  - Mock NFT badges and transaction history

**Session Management**
- connect-pg-simple package ready for PostgreSQL session store
- User authentication state stored in localStorage (temporary)
- Prepared for secure session-based authentication

### Authentication & Authorization

**Current Implementation**
- Simple email/password authentication
- User type discrimination (handicapped vs. partner)
- Partner subtype selection (association/company/individual/institution)
- Client-side route protection checking user type
- Session persistence via localStorage

**Security Preparation**
- Password validation (minimum 6 characters)
- Email uniqueness checking
- User type verification on protected routes
- Ready for bcrypt password hashing integration
- Structured for JWT or session-based auth upgrade

**Trust & Verification System**
- Trust score (0-100) for users based on activity
- HBAR balance tracking for blockchain integration
- NFT badge system for verified contributions
- Transaction status tracking (pending/success/failed)

## External Dependencies

### UI & Component Libraries
- **Radix UI Primitives**: Comprehensive set of unstyled, accessible components (Dialog, Dropdown, Select, Tabs, Toast, etc.)
- **shadcn/ui**: Pre-styled component collection built on Radix
- **Lucide React**: Icon library for consistent iconography
- **class-variance-authority**: Type-safe component variant management
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens

### Form & Validation
- **React Hook Form**: Performant form state management
- **Zod**: TypeScript-first schema validation
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### Data Fetching & State
- **TanStack Query**: Server state management and caching
- **Wouter**: Minimal routing solution (4x smaller than React Router)

### Date & Time
- **date-fns**: Modern date utility library with locale support (French)

### Database & ORM (Prepared)
- **Drizzle ORM**: TypeScript ORM for PostgreSQL
- **@neondatabase/serverless**: Serverless Postgres driver for edge environments
- **drizzle-zod**: Zod schema generation from Drizzle tables

### Development Tools
- **Vite Plugins**: 
  - @replit/vite-plugin-runtime-error-modal (error overlay)
  - @replit/vite-plugin-cartographer (code mapping)
  - @replit/vite-plugin-dev-banner (development indicator)
- **ESBuild**: Fast TypeScript/JavaScript bundler for production builds
- **tsx**: TypeScript execution for development server

### Future Blockchain Integration
The codebase includes types and data structures for Hedera blockchain integration:
- Transaction hash tracking in transaction records
- HBAR balance management in user profiles
- NFT metadata structure for on-chain badges
- Smart contract address placeholders in transactions

### Design Resources
- **Google Fonts**: Inter (primary) and Poppins (accent) for typography
- Custom color system with semantic tokens for trust (blue), success (green), and premium features (purple)
- Responsive breakpoints following Tailwind's mobile-first approach