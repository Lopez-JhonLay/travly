# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any code.

# Travly — AI Trip Planner

## Tech Stack

- **Framework:** Expo SDK 57 (React Native 0.86)
- **Language:** TypeScript (strict mode)
- **Routing:** Expo Router (file-based, `src/app/` directory)
- **Styling:** NativeWind v4 (Tailwind CSS v3.4.17)
- **Auth:** Clerk (`@clerk/clerk-expo`)
- **Error Tracking:** Sentry (`@sentry/react-native`)
- **Database:** Neon (Postgres) + Drizzle ORM
- **Server State:** TanStack Query
- **Client State:** Zustand
- **AI:** OpenRouter (GPT-4o-mini)
- **Background Jobs:** Ingest
- **Push Notifications:** Expo Push Notifications API
- **Images:** ImageKit (optimization/CDN)
- **Destinations API:** OpenTripMap

## Project Structure

```
travly/
├── src/
│   ├── app/                     # Expo Router pages (file-based routing)
│   │   ├── _layout.tsx          # Root layout (ClerkProvider + Sentry)
│   │   ├── index.tsx            # Landing / sign-in redirect
│   │   ├── (auth)/              # Auth group (sign-in, sign-up)
│   │   ├── (tabs)/              # Tab layout (Home, My Trips, Profile)
│   │   ├── destination/[id].tsx # Destination detail
│   │   ├── trip/[id].tsx        # Trip detail (day-by-day itinerary)
│   │   └── api/                 # Expo API Routes (+api.ts)
│   ├── components/
│   │   ├── ui/                  # Reusable UI primitives
│   │   ├── home/                # Home screen components
│   │   ├── destination/         # Destination + form components
│   │   └── trip/                # Trip detail components
│   ├── lib/                     # Utilities (db, clerk, openrouter, ingest, push)
│   ├── types/index.ts           # Shared TypeScript types
│   ├── hooks/                   # Custom React hooks
│   └── constants/index.ts       # App-wide constants
├── db/schema.ts                 # Drizzle schema definitions
├── global.css                   # Tailwind CSS directives (imported in _layout.tsx)
├── metro.config.js              # Metro bundler (NativeWind + Sentry)
├── babel.config.js              # Babel config (nativewind/babel + jsxImportSource)
├── tailwind.config.js           # Tailwind config (nativewind/preset)
└── app.json                     # Expo config + Sentry plugin
```

## Design System

- **Dark mode first** — deep navy-blue theme (#0B132B — #1C2541)
- **Glassmorphism** — semi-transparent cards with backdrop blur
- **Primary accent:** Electric blue (#3A86FF) — cyan (#00B4D8) gradient
- **AI accent:** Emerald green (#00E676)
- **Rounded corners:** 16-20px radius
- **Typography:** Clean sans-serif (Inter/SF Pro style)
- **v1 is Android-first**, Google-only auth, PHP currency

## Navigation Structure

- **Root layout** (`_layout.tsx`): Stack navigator with global providers
- **Auth group** (`(auth)/`): Pre-sign-in flow (welcome, sign-in, sign-up)
- **Tabs group** (`(tabs)/`): Post-sign-in main app
  - **Home tab:** Search bar, popular destinations, your trips
  - **My Trips tab:** List of generated trips with status badges
  - **Profile tab:** User info, stats, settings, sign out
- **Destination detail:** `destination/[id].tsx` — places + generate trip form
- **Trip detail:** `trip/[id].tsx` — day-by-day itinerary

## Key Conventions

### Routing

- Use Expo Router file-based routing (`src/app/`)
- Always use `( )` for route groups (e.g., `(tabs)`, `(auth)`)
- API routes use `+api.ts` suffix (e.g., `trips/index+api.ts`)
- **Always use native tabs** (from `expo-router`) with `TabList`, `TabSlot`, `TabTrigger` — never JS-based tab libraries

### Styling

- **Use Tailwind classes with `className`** — never `StyleSheet.create()`
- All styling goes directly on elements via `className` prop
- Use `{ }` template strings for conditional classes (e.g., `className={`flex-1 ${isActive ? 'bg-blue-500' : 'bg-gray-800'}`}`)

### Auth

- ClerkProvider wraps the root layout
- Google OAuth only (no Apple sign-in for v1)
- Auth screens live in `(auth)/` group
- Protected routes inside `(tabs)/`

### Data Fetching

- TanStack Query for server state (trips, destinations)
- Zustand for UI state (form data, modal visibility, filters)

### API Routes

- All backend logic in `src/app/api/` using Expo API Routes (`+api.ts`)
- Server-side only (not bundled in client)
- Ingest jobs enqueued from API routes

### Imports

- Use `@/` alias for `./src/*` (e.g., `@/lib/db`, `@/components/ui/Button`)
- Use `@/assets/` alias for `./assets/*` (e.g., `@/assets/images/splash-icon.png`)

### Error Handling

- Sentry captures exceptions automatically via `Sentry.wrap()`
- Sentry init in `_layout.tsx` with DSN from `EXPO_PUBLIC_SENTRY_DSN` env var

### Critical Rules

- **Read Expo SDK 57 docs** at https://docs.expo.dev/versions/v57.0.0/ before writing any code — Expo APIs change frequently
- **Never use `StyleSheet.create()`** — always use NativeWind `className`
- **Never run the application** — it will always be running on a separate terminal
- Android-first development
- Max 3 trip generations per user (enforce server-side)
- Costs in PHP (Philippine Pesos)
