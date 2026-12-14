
# CamTrip — Cambodia Travel Discovery and Itinerary Planning

CamTrip is a Cambodia travel discovery and manual budget itinerary planning application.

## Technology Stack

- Vue 3
- TypeScript
- Vue Router
- Pinia
- NestJS, Prisma 7, and PostgreSQL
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

The API runs on port `3001` and uses the contract prefix `/api`. Set a random `JWT_SECRET` of at least 32 characters in `api/.env`. Do not commit either `.env` file. No seed script is configured yet.

### 3. Start the Vue frontend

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
- `POST /api/categories` (ADMIN token)
- `GET /api/places` (optional `province`, `categoryId`, and `search` filters)
- `GET /api/places/:id`
- `POST /api/places` (ADMIN token)
- `POST /api/auth/register` (creates a TRAVELER account and returns a JWT)
- `POST /api/auth/login` (verifies credentials and returns a JWT)
- `GET|POST /api/trips`, `GET|PATCH|DELETE /api/trips/:id` (JWT; owner only, ADMIN can manage any trip)
- `GET|POST /api/trips/:id/items`, `DELETE /api/trip-items/:id` (JWT; trip owner only, ADMIN can manage any trip)

See [API access contract](docs/API_CONTRACT.md) for authentication, role, and 403 behavior. Place responses include category information. Category and place POST requests write to PostgreSQL. Use the examples in `request.http`; create a category before adding a place that refers to its ID. Passwords use argon2id; existing scrypt hashes are upgraded on successful login.

## Main Features

- Browse Cambodian destinations.
- Search destinations by name or province.
- View destination details.
- View existing trips.
- Create trips with form validation.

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
npm.cmd run type-check
npm.cmd run build
npm.cmd run test:unit
```
