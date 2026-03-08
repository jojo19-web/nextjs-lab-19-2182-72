# Next.js Lab - Component Patterns

This project demonstrates 10 essential Next.js component patterns using the App Router, progressing from basic static components to advanced patterns including Server Actions, Middleware, and global state management.

## Component Patterns Implemented

### Basic Components (Tasks 01-04)
1. **Static Functional Component** (`src/app/components/Hello.tsx`)
   - Simple JSX component with Tailwind CSS styling
   - Default export function

2. **Component with Props** (`src/app/components/UserCard.tsx`)
   - TypeScript interface for props
   - Optional props with fallback values
   - Displays user information with avatar

3. **Client Component with useState** (`src/app/components/Counter.tsx`)
   - 'use client' directive for client-side interactivity
   - React hooks (useState) for state management
   - Increment, decrement, and reset functionality with validation

4. **Root Layout Component** (`src/app/layout.tsx`)
   - Shared navigation bar and footer
   - Metadata configuration
   - Children prop rendering

### Intermediate Patterns (Tasks 05-07)
5. **Async Server Component** (`src/app/posts/page.tsx`)
   - Async/await data fetching from JSONPlaceholder API
   - Incremental Static Regeneration (ISR) with revalidate option
   - Displays first 10 posts with titles and truncated bodies

6. **Dynamic Route Component** (`src/app/posts/[id]/page.tsx`)
   - Dynamic routing with [id] segments
   - PageProps interface with params
   - Individual post display with back navigation

7. **Server Actions** (`src/app/contact/page.tsx`)
   - 'use server' directive for server-side form handling
   - FormData extraction and processing
   - Console logging simulation and revalidatePath

### Advanced Patterns (Tasks 08-10)
8. **Suspense + Loading UI** (`src/app/posts/loading.tsx`, `SlowData.tsx`)
   - Suspense boundaries for streaming
   - Artificial delay component wrapped in Suspense
   - Skeleton loading UI for better UX

9. **Middleware (Route Protection)** (`middleware.ts`)
   - Route protection based on auth-token cookie
   - Redirects unauthenticated users to /login
   - Proper config matcher excluding static assets

10. **Custom Hook + Context** (`src/lib/cart-context.tsx`, `src/app/shop/page.tsx`)
    - React Context for global state management
    - Custom useCart hook
    - Shopping cart with add/remove functionality
    - Cart summary in navigation bar

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── Counter.tsx
│   │   ├── Header.tsx
│   │   ├── Hello.tsx
│   │   └── UserCard.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── login/
│   │   └── page.tsx
│   ├── posts/
│   │   ├── [id]/
│   │   │   └── page.tsx
│   │   ├── loading.tsx
│   │   ├── page.tsx
│   │   └── SlowData.tsx
│   ├── shop/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── lib/
    └── cart-context.tsx

middleware.ts
```

## Technologies Used

- Next.js 16 with App Router
- TypeScript
- Tailwind CSS
- React Server Components
- React Client Components
- Server Actions
- Middleware
- React Context & Hooks

## Deployment

This project can be deployed on Vercel or any platform supporting Next.js.

```bash
npm run build
npm start
```
