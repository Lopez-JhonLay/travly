# Travly — Implementation Plan (v1)

## Project Structure

```
travly/
├── src/
│   ├── app/                          # Expo Router pages
│   │   ├── _layout.tsx               # Root layout (ClerkProvider + QueryClientProvider)
│   │   ├── index.tsx                  # Landing / sign-in redirect
│   │   ├── (auth)/
│   │   │   └── _layout.tsx           # Auth group layout
│   │   ├── (tabs)/
│   │   │   ├── _layout.tsx           # Tab layout (Home + My Trips + Profile)
│   │   │   ├── home.tsx              # Home screen with hero, search, popular, past trips
│   │   │   ├── trips.tsx             # My trips list
│   │   │   └── profile.tsx           # Profile screen with settings
│   │   ├── destination/
│   │   │   └── [id].tsx              # Destination detail + generate trip form
│   │   ├── trip/
│   │   │   └── [id].tsx              # Trip detail (day-by-day itinerary)
│   │   └── api/                      # Expo API Routes (server-side)
│   │       ├── destinations/
│   │       │   ├── search+api.ts     # Search destinations via OpenTripMap
│   │       │   └── [id]+api.ts       # Get destination details + nearby places
│   │       ├── trips/
│   │       │   ├── index+api.ts      # List user trips, create trip
│   │       │   ├── [id]+api.ts       # Get single trip detail
│   │       │   └── generate+api.ts   # Trigger AI generation (enqueue Ingest job)
│   │       └── webhook/
│   │           └── ingest+api.ts     # Ingest job completion webhook
│   ├── components/
│   │   ├── ui/                       # Reusable UI primitives
│   │   ├── home/                     # Home screen components
│   │   ├── destination/              # Destination + form components
│   │   └── trip/                     # Trip detail components
│   ├── lib/
│   │   ├── db.ts                     # Neon/Drizzle connection
│   │   ├── clerk.ts                  # Clerk server helpers
│   │   ├── openrouter.ts             # OpenRouter AI client
│   │   ├── ingest.ts                 # Ingest client
│   │   └── push.ts                   # Expo push notification sender
│   ├── types/
│   │   └── index.ts
│   ├── hooks/
│   │   ├── useTrips.ts
│   │   ├── useDestinations.ts
│   │   └── useGenerateTrip.ts
│   └── constants/
│       └── index.ts
├── db/
│   └── schema.ts                     # Drizzle schema
└── app.json
```

## Build Order (Step-by-Step)

### Phase 1: Foundation (Dependencies, DB, Auth)

1. Install dependencies (Clerk, TanStack Query, Zustand, drizzle-orm, Neon, etc.)
2. Set up Neon DB + Drizzle schema (User, Trip, DayPlan, Activity, AI_Log tables)
3. Set up Clerk provider in root layout
4. Create auth screens (sign-in/sign-up with Google)

### Phase 2: Core Screens & Navigation

5. Tab layout (Home + My Trips)
6. Home screen (hero, search bar, popular destinations, past trips)
7. Destination detail screen
8. Generate trip form (embedded in destination detail)
9. Trip detail screen (day-by-day itinerary display)

### Phase 3: API Routes & Backend

10. Destination API routes (search + details via OpenTripMap)
11. Trip API routes (list, create, get)
12. Generate API route (enqueue Ingest job + create trip record)
13. Ingest webhook (process AI generation, save itinerary, send push)

### Phase 4: AI Integration & Background Jobs

14. OpenRouter client (GPT-4o-mini prompt + structured response parsing)
15. Ingest job setup (background AI generation)
16. Push notification service

### Phase 5: Polish & Rate Limiting

17. Rate limiting (3 generations per user)
18. Loading states, empty states, error handling
19. Sentry integration
20. Final testing & cleanup

## Key Decisions

- **Database:** Neon (Postgres) with Drizzle ORM
- **Auth:** Clerk with Google OAuth, synced to Neon users table
- **API Routes:** Expo API Routes (`+api.ts`) — server-side, run in Node.js context
- **Background Jobs:** Ingest — enqueued from API route, processes AI call, saves result, sends push
- **AI:** GPT-4o-mini via OpenRouter with structured JSON prompt for itinerary
- **Destinations:** OpenTripMap API (free tier) for city search, place details, photos
- **State:** TanStack Query for server state (trips, destinations), Zustand for UI state (form, modals)
- **Rate Limiting:** Server-side check on trip count per user (max 3)
- **Push:** Expo Push Notifications API called from Ingest job after completion
