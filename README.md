# AI-Powered Map Price Lookup Web App

An intelligent web application that displays a live map and allows users to click on any location (land, buildings, houses, cafes, etc.) to instantly see real-time pricing information powered by AI.

## Features

- 🗺️ **Interactive Map Display** - Full-screen map view with zoom and pan controls
- 🤖 **AI-Powered Recognition** - Automatically identifies property types (land, building, house, cafe, etc.)
- 💰 **Real-Time Pricing** - Displays estimated prices based on location and property type
- 📍 **Click-to-Query** - Simple one-click interaction to get property information
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🔍 **Property Details** - Shows location details, type, estimated price, and more

## Tech Stack

### Frontend
- **React** - UI framework
- **Leaflet/Google Maps API** - Interactive map display
- **Axios** - HTTP client for API calls
- **Tailwind CSS** - Styling

### Backend
- **Node.js + Express** - Server and routing
- **OpenAI API** - AI-powered image analysis and property identification
- **MongoDB/PostgreSQL** - Price data storage
- **Geocoding API** - Location-based lookups

## Installation

```bash
# Clone repository
git clone https://github.com/luffydm11/ai-map-price-app.git
cd ai-map-price-app

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env

# Run development server
npm run dev
```

## Environment Variables

Create a `.env` file with:

```
REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key
REACT_APP_BACKEND_URL=http://localhost:5000
OPENAI_API_KEY=your_openai_key
DATABASE_URL=your_database_url
```

## Project Structure

```
├── frontend/          # React application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.js
│   └── package.json
├── backend/           # Node.js API server
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   └── server.js
├── .env.example
└── README.md
```

## API Endpoints

- `POST /api/identify` - Identify property at coordinates
- `GET /api/price/:lat/:lng` - Get price estimate for location
- `GET /api/nearby-properties` - Find nearby properties with prices

## Usage

1. Open the app in your browser
2. View the interactive map
3. Click on any location (building, land, cafe, etc.)
4. AI identifies the property type
5. Price information appears instantly
6. View detailed property information in the popup

## License

MIT
