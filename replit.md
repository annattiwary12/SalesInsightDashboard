# Sales Insight Dashboard

## Overview

A real-time sales analytics dashboard application that provides comprehensive insights into regional performance, product revenue, and sales trends. Built as a full-stack TypeScript application with a React frontend and Express backend, the system processes and visualizes sales data across multiple dimensions (regions, products, time periods) with interactive filtering capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework Choice: React with Vite**
- **Rationale**: Vite provides fast development builds and hot module replacement, essential for rapid iteration on data visualization components
- **Technology Stack**: React 18, TypeScript, Wouter (routing), TanStack Query (data fetching)
- **State Management**: TanStack Query for server state, local React state for UI interactions
- **Pros**: Fast builds, excellent developer experience, modern tooling
- **Cons**: Requires build step for production

**UI Component System: shadcn/ui with Radix UI primitives**
- **Rationale**: Accessible, customizable components that align with the design system requirements (Carbon Design + Linear influences)
- **Implementation**: Custom theme using CSS variables for consistent theming across light/dark modes
- **Typography**: Inter font family for UI, JetBrains Mono for numeric data display
- **Pros**: Full control over components, accessible by default, TypeScript support
- **Cons**: More manual setup compared to pre-built component libraries

**Data Visualization: Chart.js with react-chartjs-2**
- **Rationale**: Proven library for analytics dashboards with good performance for the expected data volumes
- **Chart Types**: Line charts (trends), bar charts (regional comparison), doughnut charts (product distribution)
- **Pros**: Well-documented, extensive customization, responsive
- **Cons**: Less declarative than newer libraries like Recharts

**Styling Approach: Tailwind CSS**
- **Rationale**: Utility-first approach enables rapid UI development while maintaining design consistency
- **Design System**: Follows spacing primitives (2, 4, 6, 8, 12, 16), 12-column grid system
- **Theme System**: CSS custom properties for dynamic theming with light/dark mode support
- **Pros**: Minimal CSS bundle size, consistent spacing/sizing, highly customizable
- **Cons**: Verbose class names in JSX

### Backend Architecture

**Server Framework: Express.js**
- **Rationale**: Lightweight, well-established Node.js framework suitable for REST APIs
- **Structure**: Route-based organization with separation of concerns (routes, storage, database)
- **Middleware**: JSON body parsing, request logging, error handling
- **Pros**: Minimal overhead, extensive ecosystem, easy to understand
- **Cons**: Requires manual structure setup compared to opinionated frameworks

**Database Layer: Drizzle ORM with PostgreSQL**
- **Database**: PostgreSQL (via Neon serverless)
- **ORM Choice**: Drizzle ORM for type-safe database operations
- **Schema Design**: 
  - `sales` table: Core analytics data (date, region, product, revenue)
  - `users` table: User authentication support (currently defined but not implemented in routes)
- **Rationale**: Drizzle provides excellent TypeScript support with minimal runtime overhead
- **Pros**: Type safety, SQL-like syntax, lightweight
- **Cons**: Smaller ecosystem than Prisma

**Data Storage Pattern: Repository Pattern**
- **Interface**: `IStorage` defines contract for data operations
- **Implementation**: `DatabaseStorage` class implements the interface
- **Rationale**: Abstracts database operations, making it easier to swap implementations or add caching
- **Pros**: Testable, maintainable, flexible
- **Cons**: Additional abstraction layer

**API Design: RESTful endpoints**
- **Endpoints**:
  - `GET /api/sales` - Fetch sales with optional filters (region, startDate, endDate)
  - `POST /api/sales` - Create single sale record
  - `POST /api/sales/bulk` - Bulk create sales records
- **Filtering Strategy**: Query parameters for flexible data retrieval
- **Validation**: Zod schemas for request validation
- **Rationale**: REST is well-understood, cacheable, and sufficient for current requirements
- **Alternative Considered**: GraphQL would reduce over-fetching but adds complexity not needed for this scale

### Data Flow Architecture

**Client-Server Communication**
- **Pattern**: React Query manages all server state with automatic caching and refetching
- **Query Keys**: Includes filter parameters for automatic cache invalidation on filter changes
- **Error Handling**: Centralized error boundaries and toast notifications
- **Rationale**: React Query eliminates boilerplate for data fetching, caching, and synchronization
- **Pros**: Automatic background refetching, optimistic updates support, cache management
- **Cons**: Learning curve for advanced features

**Development/Production Separation**
- **Development**: Vite dev server with HMR, Express API server on same process
- **Production**: Static build served by Express
- **Build Process**: Separate frontend (Vite) and backend (esbuild) builds
- **Rationale**: Fast development experience while maintaining simple deployment

### Seeding and Development Data

**Faker.js Integration**
- **Purpose**: Generates realistic test data for development
- **Implementation**: `server/seed.ts` creates 30 days of sales data across 4 regions and 5 products
- **Rationale**: Provides immediate value for testing visualizations and filters without manual data entry
- **Data Characteristics**: 8-15 sales per day, revenue range $500-$5000

## External Dependencies

### Core Framework Dependencies
- **React 18**: Frontend UI framework
- **Express**: Backend HTTP server
- **TypeScript**: Type safety across entire stack
- **Vite**: Build tool and development server

### Database and ORM
- **@neondatabase/serverless**: PostgreSQL serverless connection pooling
- **drizzle-orm**: TypeScript ORM for database operations
- **drizzle-kit**: Schema migrations and management

### Data Fetching and State Management
- **@tanstack/react-query**: Server state management and caching

### UI Component Libraries
- **@radix-ui/***: Unstyled, accessible UI primitives (20+ component packages)
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **clsx** + **tailwind-merge**: Conditional className handling

### Data Visualization
- **chart.js**: Canvas-based charting library
- **react-chartjs-2**: React wrapper for Chart.js

### Form Handling and Validation
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation integration
- **zod**: Schema validation for forms and API requests

### Routing
- **wouter**: Lightweight client-side routing (alternative to React Router)

### Development Tools
- **@faker-js/faker**: Test data generation
- **tsx**: TypeScript execution for development
- **esbuild**: Fast JavaScript bundler for production builds

### Styling and Design Tokens
- **postcss**: CSS processing
- **autoprefixer**: CSS vendor prefixing
- **Google Fonts**: Inter and JetBrains Mono fonts via CDN

### Replit-Specific Integrations
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay
- **@replit/vite-plugin-cartographer**: Code mapping for Replit
- **@replit/vite-plugin-dev-banner**: Development environment indicator

### Design System Reference
- **shadcn/ui**: Component patterns (not a runtime dependency, but defines component structure)
- **Design Approach**: Follows Carbon Design System and Linear UI patterns for analytics-focused interface