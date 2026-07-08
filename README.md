# Travly — AI Trip Planner

**Travly** is an AI-powered trip planning app (Android only, v1) that generates personalized day-by-day travel itineraries. Built with Expo SDK 57.

## Tech Stack

- **Client**: Expo (React Native, Android)
- **Backend**: Expo API Routes (server-side)
- **Database**: Neon (Postgres) with Drizzle ORM
- **Auth**: Clerk (Google OAuth)
- **Background Jobs**: Ingest
- **AI**: GPT-4o-mini via OpenRouter
- **Destination Data**: OpenTripMap API
- **State Management**: TanStack Query + Zustand
- **Error Monitoring**: Sentry

## Getting Started

1. Install dependencies

   ```bash
   npm install
   ```

2. Set up environment variables (copy `.env.example` to `.env` and fill in your keys)

3. Start the app

   ```bash
   npx expo start
   ```

4. Press `a` to open on Android emulator/device

## Features (v1)

- Google sign-in via Clerk
- Search destinations and browse popular places
- AI-generated day-by-day itineraries (max 3 generations per user)
- Push notification when your trip is ready
- Trip details with daily schedule, hotel suggestions, and cost breakdown (PHP)
- Profile screen with settings

## Project Structure

```
src/
├── app/          # Expo Router pages & API routes
├── components/   # Reusable UI components
├── hooks/        # Custom React hooks (TanStack Query)
├── lib/          # Server utilities (DB, Clerk, OpenRouter, Ingest, Push)
└── types/        # TypeScript type definitions
```

## Rate Limits

- 3 trip generations per user (lifetime)
- OpenRouter free tier rate limits apply
- OpenTripMap free tier: ~1,000 RPM

## License

MIT
