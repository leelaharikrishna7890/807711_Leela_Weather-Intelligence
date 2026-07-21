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

## 🌐 Setup, Integration & Deployment Guides

### 1. 🤖 Google AI Studio Setup & Export
To manage, customize, or preview this application within Google AI Studio:
1. **Access the Applet**: Open your project workspace in [Google AI Studio](https://ai.studio).
2. **Configure Environment Variables**: If you introduce backend capabilities or Gemini integrations, define them in the AI Studio Settings menu. By default, this application's client-side search and Open-Meteo fetches do not require API keys.
3. **Interactive Previews**: The development workspace automatically spins up a Cloud Run container and exposes a live preview on port `3000`. You can interact with the app, click the **Locate** button, or test coordinates.
4. **Export Options**: 
   - Open the **Settings/Project Menu** (gear icon) in AI Studio.
   - Select **Export to ZIP** to download a local copy of your code.
   - Select **Export to GitHub** to link this workspace directory directly to an online repository.

### 2. 🔄 GitHub Sync Workflow
Syncing your Google AI Studio project with GitHub allows version control, collaboration, and continuous deployment triggers:
1. **Authorize GitHub**: Click on the **GitHub** integration icon in the AI Studio interface.
2. **Choose Repository**: Connect to an existing repository or click **Create Repository** to automatically push the codebase.
3. **Sync Direction**: 
   - **AI Studio → GitHub**: Any modifications written by the AI agent or edited manually in the AI Studio editor are committed and pushed to your target branch.
   - **GitHub → AI Studio**: Pull changes made by collaborators or custom workflows directly back into the sandbox space.
4. **Git Ignore Handling**: Artifacts like `node_modules`, `dist/`, and local configurations are automatically ignored using `.gitignore` to keep the repository clean.

### 3. ⚡ Cloudflare Pages Deployment (Step-by-Step)
Deploy your static React/Vite app globally with ultra-low latency using **Cloudflare Pages**:

#### Option A: Direct Git Integration (Recommended for Continuous Deployment)
1. **Log in to Cloudflare**: Navigate to the [Cloudflare Dashboard](https://dash.cloudflare.com/) and click on **Workers & Pages** in the sidebar.
2. **Create Application**: Select **Create Application** under the **Pages** tab, and click **Connect to Git**.
3. **Select Repository**: Authorize your GitHub account and select your synchronized repository.
4. **Configure Build Settings**:
   - **Framework Preset**: Select **Vite** or choose **None** and use the manual inputs below:
   - **Build Command**: `npm run build`
   - **Build Output Directory**: `dist`
5. **Node Version Requirement**: Ensure Cloudflare uses Node.js 18+. In the Pages project settings, go to **Environment Variables** and add:
   - Variable Name: `NODE_VERSION`
   - Value: `18` or `20`
6. **Save and Deploy**: Click **Save and Deploy**. Cloudflare will automatically build and distribute your weather dashboard onto their global network, providing you with a custom `*.pages.dev` subdomain.

#### Option B: Wrangler CLI (Manual Upload)
If you prefer building locally and deploying directly through the terminal:
1. Install the Cloudflare Wrangler CLI globally:
   ```bash
   npm install -g wrangler
   ```
2. Build your React app to compile static production-ready files:
   ```bash
   npm run build
   ```
3. Authenticate with your Cloudflare account:
   ```bash
   wrangler login
   ```
4. Deploy the production folder (`dist`) directly to Pages:
   ```bash
   wrangler pages deploy dist
   ```
   Select your project name or create a new one, and confirm the project creation.

---

*This application is fully compliant with Google AI Studio Sandbox architectures, rendering smoothly within responsive iframe containers.*
