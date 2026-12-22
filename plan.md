Build a modern, mobile-first Progressive Web App (PWA) for an 
Indian Catering Booking Business ("Utsav Catering" - placeholder name) using React + Vite + Tailwind CSS on the frontend and a lightweight Node.js + Express backend (currently powered by structured JSON dummy data so it can be easily swapped with real database data later).

### 1. Visual Theme & UI/UX Direction
- **Aesthetic:** Warm, appetizing, royal Indian hospitality feel. Clean, spacious, and similar to modern food apps (Swiggy/Zomato) but tailored for weddings and events.
- **Color Palette:**
  - Background: Soft Warm Cream (`#FAF6F0`)
  - Card Surface: Pure White (`#FFFFFF`) with subtle borders (`#EFE6D8`)
  - Primary Accent: Deep Saffron / Warm Gold (`#C67C2B` / `#D97706`)
  - WhatsApp / Action CTA: Forest/WhatsApp Green (`#25D366` / `#16A34A`)
  - Text: Dark Espresso/Charcoal (`#1F1A17`) for headings, Muted Brown/Grey (`#6B5E55`) for subtitles.
- **Typography:** Clean sans-serif (e.g., Inter or Plus Jakarta Sans) with clear hierarchy for headings, prices (in ₹), and guest counts.
- **Navigation:** Fixed bottom navigation bar on mobile (4 tabs: `Home`, `Menu`, `My Plate`, `Bookings`) and clean responsive centering (`max-w-md mx-auto` mobile-app frame feel on desktop, with an option to view full desktop layout cleanly).

---

### 2. Screens & Core Features (Customer-Side)

#### Screen 1: Home (Discovery & Showcase)
- **Header:** Brand logo + name ("Utsav Catering"), city label (e.g., "Patna, India"), and a notification bell icon.
- **Greeting & Search:** "Namaste, Guest 👋" + Search bar ("Search cuisines, events, packages...").
- **Choose Your Occasion (Icon Row):** 4 selectable circular cards — `Wedding`, `Birthday`, `House Party`, `Corporate`. Clicking an occasion filters/highlights matching packages.
- **Live Event Highlights (Stories-style horizontal scroll):** Circular thumbnail cards showing real setup categories (`Grand Buffet`, `Live Chaat`, `Tandoor Setup`, `Royal Desserts`, `Mocktail Bar`). Clicking opens a quick full-screen preview modal with photos and a short description.
- **Popular Packages (Horizontal/Grid Cards):** 2–3 curated package cards (e.g., *Royal Wedding Feast*, *Traditional Shahi Veg*, *Classic House Party*) showing cover photo, Veg/Non-Veg tag, item count, approx. price per plate (e.g., `₹850/plate`), and star rating. Clicking allows viewing package items or loading them directly into "My Plate".

#### Screen 2: Explore Menu (Visual Food Selection)
- **Header & Search:** Back button, "Explore Menu" title, and live search input.
- **Veg Only Toggle Switch:** Prominent green switch that immediately filters out non-veg dishes.
- **Category Tabs (Scrollable Pills):** `Starters`, `Main Course`, `Live Counters`, `Breads & Rice`, `Desserts`, `Drinks` (showing item counts per tab).
- **Food Dish Grid (2-column mobile grid):**
  - High-quality food thumbnail image (use clean dummy image URLs/Unsplash placeholders).
  - Green Veg / Red Non-Veg dot icon in the top-right corner of the image.
  - Dish name, short 1-line description, and optional tags (`Chef's Special`, `Spicy`, `Jain Available`).
  - Toggle button: `+ Add to Plate` (green) changes to `Added ✓` when selected.
- **Sticky Bottom Bar:** Appears whenever ≥ 1 item is selected, showing `X Items Selected • View My Plate →` leading to the Booking Summary screen.

#### Screen 3: Booking Summary & Estimate ("My Plate")
- **Event Details Card:** Selectable Event Type (`Wedding Reception`, `Birthday Party`, etc.), Event Date picker, Meal Slot (`Lunch` / `Dinner`), and Venue/Area text input.
- **Estimated Guests Slider:** Interactive range slider from `50` to `1000+` guests (step of 25 or 50), displaying the selected count clearly.
- **Selected Items Accordion:** Displays avatar-style thumbnails of selected dishes, expandable to view/remove individual items or add notes (e.g., "Less spicy").
- **Setup & Service Add-ons:** Checkboxes/toggles to include `Royal Buffet Setup`, `Live Chaat Counter`, `Full Serving Staff / Waiters`, or `Only Food Drop-off`.
- **Dynamic Cost Breakdown Card:**
  - Calculates approx. `Estimated Cost per plate` based on selected dishes/addons.
  - Calculates `Total Estimate` (`Guests × Per Plate Price`, formatted in Indian numbering system e.g., `₹2,97,500`).
  - Clear disclaimer: *"Final quote subject to customization & consultation."*
- **Primary Action Button (WhatsApp Integration):**
  - Prominent green button: **"Send Quote on WhatsApp"**.
  - On click, dynamically builds a clean, formatted message containing: Event Type, Date, Guests, Setup Add-ons, list of selected dishes, and Estimated Budget.
  - Opens `https://wa.me/91XXXXXXXXXX?text=<encodeURIComponent(message)>` in a new tab/app.
  - Also saves a copy of the request to `localStorage` so it appears inside the `Bookings` tab.

#### Screen 4: Bookings (Inquiry History)
- Lists all saved/sent WhatsApp quote requests from `localStorage` with date, guest count, estimated cost, and a button to re-open/resend on WhatsApp.

---

### 3. Dummy Data & Node.js Backend Structure
- Create a clean `backend/` folder with Express (`server.js`):
  - `GET /api/packages` → returns curated catering packages from `data/packages.json`.
  - `GET /api/menu` → returns categorized dishes (`id`, `name`, `category`, `isVeg`, `pricePerPlate`, `description`, `image`, `tags`) from `data/menu.json`.
  - `GET /api/highlights` → returns event setup highlight stories from `data/highlights.json`.
  - `POST /api/bookings` → optional endpoint to log inquiry details (in-memory or JSON file for now).
- Ensure the frontend cleanly fetches from these APIs, with a graceful fallback to local dummy data if the backend isn't running during quick previews.

---

### 4. Native PWA Setup (No heavy third-party PWA plugins)
Implement a lightweight, native PWA setup in Vite + React so the app is installable on Android/iOS/Desktop:
1. **`public/manifest.json`:**
   - `name`: "Utsav Catering"
   - `short_name`: "Utsav"
   - `start_url`: "/"
   - `display`: "standalone"
   - `background_color`: "#FAF6F0"
   - `theme_color`: "#C67C2B"
   - Include standard icons (`192x192` and `512x512` PNG placeholders in `public/icons/`).
2. **`public/sw.js` (Service Worker):**
   - Cache core app shell (`index.html`, CSS/JS assets, manifest) on `install`.
   - Use a network-first strategy for API calls and cache-first fallback for static assets/images so the UI feels fast and works offline.
   - Clean up old caches on `activate`.
3. **Registration in `src/main.jsx`:**
   - Register `/sw.js` inside `window.addEventListener('load', ...)` only when `'serviceWorker' in navigator`.
4. **`index.html`:**
   - Link `<link rel="manifest" href="/manifest.json" />`, set `<meta name="theme-color" content="#C67C2B" />`, and add Apple mobile web app meta tags (`apple-mobile-web-app-capable`, `apple-touch-icon`).
5. **Custom Install Prompt Banner:**
   - Capture the `beforeinstallprompt` event in React and show a subtle, dismissible "Install App" banner/button in the Home screen header when the app is installable.

---

### 5. Deliverables & Code Quality
- Provide clean, modular React components (`Navbar`, `OccasionSelector`, `HighlightsModal`, `DishCard`, `GuestSlider`, `WhatsAppButton`).
- Use Lucide React icons for crisp UI icons.
- Ensure smooth transitions, zero console errors, proper image aspect ratios (`object-cover`), and full mobile touch responsiveness.