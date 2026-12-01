
# CamTrip — Frontend Prototype

CamTrip is a Cambodia travel discovery and manual budget itinerary planning application.

## Technology Stack

- Vue 3
- TypeScript
- Vue Router
- Pinia
- json-server
- HTML and CSS

## Project Setup

### 1. Clone the repository

```bash
git clone https://github.com/Mookineii/camtrip.git
cd camtrip/frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the mock API

Open the first terminal inside the frontend directory:

```bash
npm run api
```

The mock API runs at:

http://localhost:3000

Available endpoints:

- GET /places
- GET /places/:id
- GET /categories
- GET /trips
- GET /tripItems
- GET /users

### 4. Start the frontend

Open a second terminal inside the frontend directory:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

http://localhost:5173

## Main Features

- Browse Cambodian destinations.
- Search destinations by name or province.
- View destination details.
- View existing trips.
- Create trips with form validation.
- Manage mock API data using json-server.

## Project Structure

```text
src/
├── api/
│   ├── http.ts
│   ├── places.ts
│   ├── categories.ts
│   ├── trips.ts
│   ├── tripItems.ts
│   └── users.ts
├── components/
├── router/
├── stores/
├── views/
└── types.ts

db.json
```

## Development Commands

```bash
npm run dev
npm run api
npm run type-check
npm run build
npm run test:unit
```

## Notes

This is an M1 frontend prototype using json-server as a mock REST API. Authentication, authorization, and the production backend will be implemented separately.
