# Aventra - Premium AI-Powered Trip Planner

Aventra is a premium, state-of-the-art AI-powered Trip Planner designed as a modern SaaS product. Inspired by Airbnb, Google Travel, Linear, and Apple, Aventra provides travelers with an interactive, responsive interface to generate, customize, edit, and export day-by-day travel itineraries. 

The application integrates with the **Google Gemini API** (via Node/Express backend) to generate strictly structured JSON itineraries, complete with estimated durations, category tags, costs, and geographic coordinates.

---

## 🌟 Key Features

### 1. Landing & Generation
- **Premium Hero Section**: Mesh background gradients, animated flight route graphics, and smooth Framer Motion transitions.
- **Natural Language Parsing**: Free-form travel prompt text area (e.g. *"Plan a 5-day budget trip to Goa with friends under ₹20,000"*).
- **One-Click Suggestion Templates**: Fast example prompt selectors to auto-fill search queries.
- **Smart Loading State**: Rotating travel trivia facts and skeleton placeholders during generation.

### 2. Interactive Map (Leaflet)
- **Automatic Marker Mapping**: Dynamic location pins colored according to category (Food, Adventure, Relaxation, Sightseeing, Transit).
- **Chronological Path Connections**: Dotted polyline route mapping showing travel progression day-by-day.
- **Interactive Sync**: Click a card to focus and zoom the map; click a map pin to display activity summaries.

### 3. Detailed Day-by-Day Timeline
- **Expandable Day Cards**: Accordion layout with total day themes.
- **Checklist Progress Bar**: Real-time progress trackers that advance as activities are marked completed (triggers a confetti explosion at 100%!).
- **Full Activity CRUD**: Support editing, duplicating, favoriting, deleting, and reordering (shifting up/down) itinerary elements.
- **Notes & Logs**: Save private booking references, confirmation codes, and thoughts directly onto activity cards.
- **Search & Filters**: Instantly query places, notes, or filter by category tags.

### 4. Inline Booking Customizer (Flights & Hotels)
- **Inline Date Pickers & Dropdowns**: Calendar date selectors and guest/passenger selectors integrated directly inside the card headers of flights and hotels.
- **Live Google Flights Redirect**: Redirects **Book Seat** click actions directly to a custom Google Search preloaded with departure dates and passenger counts.
- **Live Booking.com Redirect**: Redirects **Book Now** click actions directly to Booking.com preloaded with search queries, check-in dates, checkout dates (5-day stay), and guest counts.

### 5. Dynamic Climate & Currency Mapping
- **Smart Keyword Mapping**: Automatically maps key global cities (e.g. Zurich, Kyoto, Paris, Goa) to their regional country configuration, currencies (INR, CHF, EUR, JPY), and climates.
- **7-Day Weather Forecasts**: Custom procedural weather engine that generates climate-matched forecasts (chilly snow for alpine regions, humid rain for tropical zones, dry heat for deserts, mild sun for temperate cities).

### 6. Robust API & Offline Resilience
- **Gemini API JSON Schema Integration**: High-fidelity structured responses.
- **Mock Fallback Mode**: If `GEMINI_API_KEY` is missing or the API returns a rate limit, the server seamlessly falls back to local procedural mock generation, keeping the application 100% operational.
- **Request Cancellation**: AbortController stops stale requests when multiple queries are made sequentially.

### 7. Utility & State Integration
- **LocalStorage Sync**: Saves, load, renames, duplicates, and manages multiple travel draft sessions.
- **Multi-Format Exports**: Support clipboard markdown copying, URL share copying, native print stylesheets, and multi-page PDF generation (via jsPDF).
- **Dark, Light & System Theme**: Auto-detects OS theme preferences with manual override switches.

---

## 📂 Project Architecture & Folder Structure

The project follows a decoupled **Fullstack Mono-repo** layout:

```
AI_Trip_Planner/
├── backend/
│   ├── .env                    # Node Environment variables (API Keys)
│   ├── .env.example            # Sample Environment configuration
│   ├── package.json            # Node backend dependencies (Express, Gemini SDK, Cors)
│   └── server.js               # Express application with fallback mock & AI routers
├── frontend/
│   ├── public/                 # Static asset folders
│   ├── src/
│   │   ├── assets/             # Brand logos & graphics
│   │   ├── components/         # Reusable UI parts (MapSection, SavedTripsDrawer, etc.)
│   │   ├── context/            # ThemeContext & TripContext (State management)
│   │   ├── App.css             # Secondary styling defaults
│   │   ├── index.css           # Core styling, Google Fonts, Leaflet Overlays, Tailwind
│   │   ├── App.jsx             # Main dashboard assembly and landing structure
│   │   └── main.jsx            # React root injection point
│   ├── index.html              # HTML shell & SEO meta configuration
│   ├── package.json            # Client packages (Vite, React 19, Tailwind v4, jsPDF)
│   └── vite.config.js          # Vite config bundling Tailwind v4 plugin
└── README.md                   # This instruction documentation
```

---

## 🛠️ Installation & Setup Instructions

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18.0.0 or higher) installed on your system.

### Step 1: Set up the Backend
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Edit the `.env` file and replace `your_gemini_api_key_here` with a valid Google Gemini API Key.
   *Note: If you do not have an API key, you can leave it blank; the server will run in high-quality Mock Fallback Mode.*

### Step 2: Set up the Frontend
1. Open a separate terminal and navigate to the frontend folder:
   ```bash
   cd ../frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```

---

## 🚀 Running the Application Locally

For local development, we run the frontend and backend servers concurrently:

1. **Start the Backend server** (runs on port `5000` by default):
   ```bash
   cd backend
   npm run dev
   ```
   *(or `npm start` if nodemon is not preferred)*

2. **Start the Frontend client** (runs on Vite's default dev port, usually `http://localhost:5173`):
   ```bash
   cd frontend
   npm run dev
   ```

3. Open your browser and navigate to the local frontend address (e.g. `http://localhost:5173`).

---

## 🔒 Environment Variables

### Backend Configuration (`backend/.env`)
- `PORT` (Optional): The port on which the Express server runs (default: `5000`).
- `GEMINI_API_KEY`: Your Google Generative AI API Key. Get one at [Google AI Studio](https://aistudio.google.com/).

---

## 🤖 AI Usage Note
This application utilizes Google's **Gemini 1.5 Flash** (or Gemini 2.5 Flash if configured) model. By defining the `systemInstruction` as a specific JSON-only schema, we instruct the model to return structured data with zero conversational fluff, enabling direct client-side parsing without risking crashes.

---

## ⚠️ Known Limitations & Future Improvements
1. **OpenStreetMap Tile Loading**: Leaflet maps use free OpenStreetMap tiles. In areas with high traffic, tiles can occasionally load slowly.
2. **Coordinates Precision**: Gemini's lat/lng responses are estimated based on training data. For high-precision navigation, an integration with Mapbox Geocoding or Google Places API is recommended in the future.
3. **Authentication**: Aventra saves sessions in local storage. A future iteration will include Firebase or Supabase authentication to support cross-device sync.

---

## 📈 Estimated Development Time
- **Backend Setup & API Enforcer**: 2 hours
- **Frontend State System (Context API & Storage)**: 3 hours
- **Landing Layout & Hero Section (Gradients + Animations)**: 4 hours
- **Itinerary Timeline CRUD Elements**: 5 hours
- **Map Section integration (Leaflet polyline routing)**: 4 hours
- **Polish, PDF export, theme & customizer support**: 3 hours
- **Total Development Duration**: ~21 Hours
