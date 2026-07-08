# Travly — UI Design Generation Prompt

Use this prompt with Midjourney, DALL-E, or any AI image generator to create the app UI design system and screens.

---

## Prompt

Generate an image of a complete modern mobile app UI design system and all screen designs for an AI-powered trip planning app called "Travly".

Travly is a modern AI travel companion that helps users discover destinations and generate personalized AI-powered trip itineraries. The app helps users:

- Discover destinations around the world via a searchable directory
- Generate full day-by-day AI trip itineraries
- View estimated costs per day per person in PHP
- Get hotel, restaurant, and attraction suggestions
- See popular destinations for inspiration
- Receive push notifications when their AI trip is ready

## Design Style

- Ultra modern 2026 startup aesthetic
- **Dark mode first** — deep blue-dark theme throughout
- Minimalistic, clean, editorial layouts
- Large immersive destination photography as the hero of every screen, with dark gradients overlays
- Soft rounded corners (16-20px radius)
- Subtle depth, premium shadows, floating glassmorphic cards
- Pill-shaped buttons and filter chips with glow effects
- Smooth spacing and polished interactions
- Aspirational, adventurous, inspiring vibe
- NOT cluttered, NOT corporate, NOT generic travel agency style
- Clean UI mixed with modern travel branding

## Color Palette

- **Primary background**: Deep navy-blue (#0B132B to #1C2541)
- **Secondary surface**: Dark blue-gray (#1C2541, #253A5E)
- **Card backgrounds**: Semi-transparent glassmorphism (#1C2541 with 80% opacity + backdrop blur)
- **Primary accent**: Bright electric blue (#3A86FF)
- **Accent gradients**: Electric blue to cyan (#3A86FF to #00B4D8)
- **Primary text**: Crisp white (#FFFFFF)
- **Secondary text**: Soft blue-gray (#B0C4DE)
- **Tertiary text / muted**: Muted blue (#6C8EB2)
- **AI accent**: Emerald green (#00E676) for AI-generated highlights
- **Warning / rate limit**: Amber (#FFB703)
- **Destructive / sign out**: Coral red (#FF5A5F)
- **Glassmorphism**: Backdrop blur with subtle blue-tinted transparency
- **Glow effects**: Subtle blue glow on CTAs and active elements
- **Border / dividers**: Subtle blue-white at 10% opacity (#B0C4DE, 10%)

## Typography

- Clean modern sans-serif (SF Pro / Inter style)
- Large editorial destination headlines
- Strong hierarchy: bold headings, medium subheads
- Comfortable readable body text
- Prominent travel metadata pills ("4 Days", "Solo Trip", "Budget", "Adventure")

## Screens (v1)

### 1. Splash Screen

- Travly logo centered
- Beautiful destination image blurred in background
- Minimal branding — just the logo and tagline
- Premium travel startup feel

### 2. Welcome / Sign-Up Screen

- Full-screen breathtaking travel photography
- Soft gradient overlay
- Headline: "Plan your perfect trip with AI"
- Subheadline: "Discover, generate, and organize your travels"
- "Continue with Google" pill button (electric blue with subtle glow)
- "Sign in with Email" secondary link
- Small "Terms & Privacy" text
- NOT Apple sign-in (v1 has Google only)

### 3. Home / Explore Screen

- Top search bar with placeholder: "Where do you want to go?"
- Large hero section with CTA: "Generate a Trip" (electric blue pill button with glow)
- "Popular Destinations" horizontal scroll section
  - Cards showing: destination image, city name, country, rating badge
- "Your Trips" section (if user has any)
  - Trip cards with: destination hero image, trip title, dates badge, status pill (e.g., "Ready", "Generating...")
  - Empty state if no trips: illustration + "No trips yet. Start planning!"
- Bottom tab bar with: Home (active), My Trips, Profile icons

### 4. Destination Detail Screen

- Large immersive hero image of the destination
- City name and country overlay
- "Popular Places to Visit" section
  - Card list: place image, name, short description, category tag (Attraction / Restaurant / Hotel)
- "Generate a Trip" sticky button at bottom (large electric blue pill with glow)
- Tapping it opens the generation form inline or as a bottom sheet

### 5. AI Trip Generator Form (Bottom Sheet)

- Title: "Create Your Trip"
- Fields:
  - **Destination** (editable text, pre-filled)
  - **Number of Days** (range picker: 1-14 days)
  - **Number of Travelers** (number input, accepts digits only)
  - **Budget per Person** (tier selector: Budget / Moderate / Luxury — pill chips)
  - **Travel Pace** (optional chip selector: Relaxed / Balanced / Packed)
  - **Interests** (optional chip selector: Food, Culture, Nature, Shopping, Nightlife — pick 2-3)
- Large CTA: **"Generate My Trip"** (electric blue with glow)
- Small note below: "You have 3 trip generations"

### 6. Loading / Generating Screen

- Full screen with destination image blurred
- Animated loading indicator (spinning compass or map pin)
- Headline: "Crafting your perfect itinerary..."
- "We'll notify you when it's ready" text
- "Notify Me" pill button (if user wants to leave)
- Push notification illustration

### 7. Trip Details Screen (Day-by-Day Itinerary)

- Large immersive destination photo header
- Trip overview row: destination, days, travelers, budget tier on glassmorphic card
- **Day-by-day timeline layout** (beautiful cards):
  - Day heading: "Day 1" with date
  - **Morning** section: activity cards (place image, name, description, estimated cost)
  - **Afternoon** section: activity cards
  - **Evening** section: activity cards
- **Hotel Suggestions** section: card row with hotel name, description, cost
- **Estimated Cost Summary** card at bottom: "Per Day Per Person" breakdown in PHP
- Disclaimer text: "AI-generated estimates. Actual costs may vary."
- Back button to home

### 8. My Trips Screen

- "My Trips" heading
- Grid or list of user's generated trips
- Each card shows: destination hero image, trip title, dates, status badge
- Status badges: "Generating..." (animated with blue pulse), "Ready" (green)
- Empty state: illustration + "No trips yet. Start exploring!"
- Bottom tab bar with: Home, My Trips (active), Profile

### 9. Profile Screen with Settings

- Large circular user avatar (from Google account)
- User name and email displayed prominently
- **Trip Stats** row: "Trips Generated" count with small trophy icon
- **Settings list** with row items:
  - **Notifications** toggle (push notifications on/off, blue when active)
  - **Currency** (display: PHP — non-editable for v1)
  - **App Preferences** (opens preferred settings)
  - **Help & Support** (contact/FAQ)
  - **Privacy Policy** link
  - **Terms of Service** link
- **Account section** at bottom:
  - "Sign Out" button (coral red text, centered)
  - "Delete Account" (small gray link)
- Clean list layout with subtle dividers between rows
- Bottom tab bar with: Home, My Trips, Profile (active)

### 10. Push Notification

- System-style push notification card:
  - Travly icon
  - Title: "Your trip is ready!"
  - Body: "Your {{destination}} itinerary has been generated. Tap to view."
  - Electric blue accent

## Direction

Design the app like a premium dark-mode travel startup product. Make every screen feel connected through one cohesive dark design system. The experience should feel: premium, aspirational, modern, minimal, travel-focused, beautiful, highly polished, with a deep blue-dark atmosphere that makes destination photography pop.

Generate high-quality mobile app mockups in Android style with realistic spacing, premium destination photography, modern travel UX, and production-ready startup design quality.

## Important Notes

- v1 is Android-only — use Android-style UI elements (Material-like, but with the premium aesthetic described above)
- Google only sign-in (no Apple sign-in)
- Only 3 trip generations per user (indicate this in the UI)
- Costs displayed in PHP (Philippine Pesos)
- No editing, sharing, or deleting trips in v1
- No booking or payment features
- No social features or collaboration
- Profile shows stats but no editable bio or travel history charts
