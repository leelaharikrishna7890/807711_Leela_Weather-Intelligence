# Weather Intelligence Engine 🌤️

A highly responsive, visual, and analytical weather intelligence dashboard designed for modern travelers, planners, and meteorology enthusiasts. Featuring a custom **Slate & Indigo Cosmic Theme**, this application offers granular predictive data and dynamic contextual planning recommendations without any trackers or private API keys.

---

## 🚀 Key Features

### 🔍 1. Smart Location Search & Autocomplete
*   **Instant Query Suggestions**: Built-in real-time lookup powered by the OpenStreetMap Nominatim reverse geocoding database.
*   **Global Access**: Search for any city, region, or town across the globe with live country badge categorization.
*   **Current Location Calibration**: One-tap native browser geo-location to quickly pin weather forecasts to your current position.

### 📊 2. Dynamic Weather Analytics
*   **Real-time Conditions**: Live indicators for absolute temperature, apparent ("feels-like") temperature, wind speed and directional compass, rainfall sum, and relative humidity.
*   **Hourly Planning Chart**: An interactive, customized SVG graphing curve tracking the next 24 hours of temperature progression layered on top of precipitation probability bars.
*   **7-Day Outlook**: A modular weekly timeline featuring custom temperature range sliders representing daily temperature extremes.

### 🧠 3. Automated Contextual Recommendations
*   **Outfit of the Day**: Smart clothing suggestions dynamically calibrated against humidity, wind chill, and active temperature.
*   **Activities Intelligence**: Evaluative scores (0-100%) and reasons for outdoor sports, hiking, and travel activities.
*   **Optimal Outdoors Slot**: Custom planning algorithm identifying the single absolute best time window tomorrow to head outside.

### ⭐ 4. Favorites Manager
*   *Pin & Unpin*: Quickly bookmark cities to save them in local storage. Favorite cards display responsive badges and persistent weather state pointers.

---

## 🎨 Design & Aesthetic Identity

The application is styled around a customized **Professional Polish & Dark Cosmic Identity** to ensure extreme readability and visual distinction:
*   **Typography**: Clean sans-serif headings using the elegant `Inter` font system paired with structural values inside monospace panels (`JetBrains Mono`).
*   **Background**: Fluid, modern radial weather gradients transition from deep sapphire/slate hues (`#0f172a`) into pitch black obsidian (`#020617`).
*   **Surfaces**: Semi-transparent, high-blur glassmorphic containers (`rgba(30, 41, 59, 0.7)`) bounded by precise border strokes for high-contrast presentation.

---

## 🛠️ Technology Stack

*   **Framework**: [React 19](https://react.dev/) + [Vite 6](https://vite.dev/)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (using native `@import "tailwindcss";` variables)
*   **Iconography**: [Lucide React](https://lucide.dev/)
*   **Geocoding**: OpenStreetMap Nominatim Database
*   **Meteorology Feed**: [Open-Meteo Free APIs](https://open-meteo.com/) (No API key required)

---

## 💻 Running Locally

To run the application inside your local system environment, proceed with the standard Node lifecycle:

### Prerequisite
Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 1. Install Dependencies
```bash
npm install
```

### 2. Launch Development Server
Starts the application on port `3000` with hot-reloading active.
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) inside your browser.

### 3. Production Build
Compile TypeScript and bundle assets into optimal static build chunks inside `/dist`.
```bash
npm run build
```

---

*This application is fully compliant with Google AI Studio Sandbox architectures, rendering smoothly within responsive iframe containers.*
