
# CamTrip — Cambodia Travel Discovery and Itinerary Planning

CamTrip is a Cambodia travel discovery and manual budget itinerary planning application.

## Technology Stack

- Vue 3
- TypeScript
- Vue Router
- Pinia
- NestJS, Prisma 7, and PostgreSQL
- json-server for frontend resources that have not migrated
- HTML and CSS

## Start the project

### 1. Start PostgreSQL

```powershell
Copy-Item .env.example .env
docker compose up -d postgres
```

PostgreSQL listens on port `5432`. Replace the example password in `.env`, then set the same password in `api/.env`'s `DATABASE_URL`.

### 2. Configure and migrate the API

```powershell
cd api
npm.cmd install
Copy-Item .env.example .env
npx.cmd prisma validate
npx.cmd prisma generate
npx.cmd prisma migrate dev
npm.cmd run start:dev
```

The API runs on port `3001` and uses the contract prefix `/api`. Do not commit either `.env` file. No seed script is configured yet.

### 3. Start json-server for remaining prototype resources

In another terminal, from `frontend/`:

```powershell
npm.cmd run api
```

json-server continues to run at:

http://localhost:3000

It serves trips, trip items, and users from `db.json`. Places and categories now come from NestJS.

### 4. Start the Vue frontend

In another terminal, from `frontend/`:

```powershell
npm.cmd install
Copy-Item .env.example .env.local
npm.cmd run dev
```

Vite runs on port `5173`. Set `VITE_API_BASE_URL` to the NestJS origin if needed (default `http://localhost:3001`).

## Implemented API endpoints

- `GET /api/categories`
- `GET /api/categories/:id`
- `POST /api/categories`
- `GET /api/places` (optional `province`, `categoryId`, and `search` filters)
- `GET /api/places/:id`
- `POST /api/places`
- `POST /api/auth/register` (creates a TRAVELER account)
- `POST /api/auth/login` (checks credentials and returns the account profile)

Place responses include category information. Category and place POST requests write to PostgreSQL. Use the examples in `request.http`; create a category before adding a place that refers to its ID. Passwords are stored as scrypt hashes.

## Frontend prototype resources

The old json-server (port 3000) continues to serve:

- GET /trips
- GET /tripItems
- GET /users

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
npm.cmd run dev
npm.cmd run api
npm.cmd run type-check
npm.cmd run build
npm.cmd run test:unit
```

Authentication, authorization, and the remaining API resources are future M2 work.
