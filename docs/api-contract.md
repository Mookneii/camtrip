
# CamTrip API Contract

**Project:** CamTrip — Cambodia Travel Discovery and Manual Budget Itinerary Planning  
**API Base URL:** `/api`  
**Format:** JSON  
**Date format:** ISO 8601 (`YYYY-MM-DD` for dates, ISO timestamp for date-time fields)

---

## 1. Resources and Fields

### 1.1 User

Represents a registered CamTrip account.

| Field | Type | Required | Rules |
|---|---|---|---|
| id | integer | Generated | Unique, positive |
| name | string | Yes | 2–80 characters |
| email | string | Yes | Valid email, maximum 254 characters, unique |
| passwordHash | string | Generated | Stored securely; never returned in API responses |
| role | enum | Generated/default | `TRAVELER` or `ADMIN` |
| createdAt | datetime | Generated | Server-generated ISO timestamp |

**Rules:**
- Email addresses must be unique.
- Password input must be at least 8 characters; the server stores only a secure password hash.
- New public registrations receive the `TRAVELER` role.
- Only an administrator can create or promote administrator accounts.

### 1.2 Category

Groups places into travel categories.

| Field | Type | Required | Rules |
|---|---|---|---|
| id | integer | Generated | Unique, positive |
| name | string | Yes | 2–50 characters, unique |
| description | string | Yes | 1–500 characters |

**Rules:**
- A category can contain many places.
- A category cannot be deleted while it contains places.

### 1.3 Place

Represents a Cambodian travel destination.

| Field | Type | Required | Rules |
|---|---|---|---|
| id | integer | Generated | Unique, positive |
| categoryId | integer | Yes | Must reference an existing category |
| name | string | Yes | 2–100 characters |
| province | string | Yes | 2–80 characters |
| description | string | Yes | 1–2000 characters |
| estimatedCost | number | Yes | Must be greater than or equal to 0 |
| imageUrl | string | Yes | Valid HTTP/HTTPS URL, maximum 2048 characters |

**Rules:**
- Every place belongs to one existing category.
- `estimatedCost` is the current reference estimate maintained by an administrator.
- Deleting a place is not allowed while it is referenced by a TripItem.
- Updating a place's estimated cost must not change existing TripItem costs.

### 1.4 Trip

Represents a traveler's planned trip.

| Field | Type | Required | Rules |
|---|---|---|---|
| id | integer | Generated | Unique, positive |
| userId | integer | Yes | Must reference an existing user |
| title | string | Yes | 2–100 characters |
| startDate | date | Yes | Valid date |
| endDate | date | Yes | Must be on or after startDate |
| budget | number | Yes | Must be greater than 0 |
| createdAt | datetime | Generated | Server-generated ISO timestamp |

**Rules:**
- A trip belongs to exactly one traveler.
- A traveler can manage only their own trips.
- A trip's start date must not be after its end date.
- All TripItem visit dates must be within the trip's date range.
- Updating trip dates must not leave existing visits outside the new date range.
- Deleting a trip also deletes its TripItems.
- Trip cost is the sum of its saved TripItem estimated costs.
- Remaining budget = budget - total estimated cost. A negative result means over budget.

### 1.5 TripItem

Represents one place included in a trip itinerary.

| Field | Type | Required | Rules |
|---|---|---|---|
| id | integer | Generated | Unique, positive |
| tripId | integer | Yes | Must reference an existing trip |
| placeId | integer | Yes | Must reference an existing place |
| visitDate | date | Yes | Must be within the trip date range |
| visitOrder | integer | Yes | Positive integer |
| estimatedCost | number | Generated/editable | Must be greater than or equal to 0 |
| notes | string | No | Maximum 500 characters |

**Rules:**
- A TripItem belongs to one trip and one place.
- The traveler must own the trip.
- When a TripItem is created, its estimatedCost is copied from the current Place estimatedCost.
- This copied value is a snapshot. Later changes to Place estimatedCost do not affect existing TripItems.
- A traveler may explicitly update the saved TripItem estimatedCost.
- Items are ordered by visitDate and then visitOrder.

---

## 2. API Endpoints

All request and response bodies use JSON.

### 2.1 Authentication

| Method | Path | Body | Success | Error statuses |
|---|---|---|---|---|
| POST | `/auth/register` | `{ name, email, password }` | 201 Created | 400, 409 |
| POST | `/auth/login` | `{ email, password }` | 200 OK | 400, 401 |

Registration creates a TRAVELER account. Login returns an authentication token and user information without passwordHash.

### 2.2 Users

| Method | Path | Body | Success | Error statuses |
|---|---|---|---|---|
| GET | `/users/me` | None | 200 OK | 401 |

Users can retrieve their own profile. Password hashes are never exposed.

### 2.3 Categories

| Method | Path | Body | Success | Error statuses |
|---|---|---|---|---|
| GET | `/categories` | None | 200 OK | — |
| GET | `/categories/:id` | None | 200 OK | 404 |
| POST | `/categories` | `{ name, description }` | 201 Created | 400, 401, 403, 409 |
| PATCH | `/categories/:id` | `{ name?, description? }` | 200 OK | 400, 401, 403, 404, 409 |
| DELETE | `/categories/:id` | None | 204 No Content | 401, 403, 404, 409 |

### 2.4 Places

| Method | Path | Body | Success | Error statuses |
|---|---|---|---|---|
| GET | `/places` | None; optional query filters | 200 OK | — |
| GET | `/places/:id` | None | 200 OK | 404 |
| POST | `/places` | `{ categoryId, name, province, description, estimatedCost, imageUrl }` | 201 Created | 400, 401, 403, 404 |
| PATCH | `/places/:id` | `{ categoryId?, name?, province?, description?, estimatedCost?, imageUrl? }` | 200 OK | 400, 401, 403, 404 |
| DELETE | `/places/:id` | None | 204 No Content | 401, 403, 404, 409 |

Optional place filters can include `province`, `categoryId`, and `search`.

### 2.5 Trips

| Method | Path | Body | Success | Error statuses |
|---|---|---|---|---|
| GET | `/trips` | None | 200 OK | 401, 403 |
| GET | `/trips/:id` | None | 200 OK | 401, 403, 404 |
| POST | `/trips` | `{ title, startDate, endDate, budget }` | 201 Created | 400, 401 |
| PATCH | `/trips/:id` | `{ title?, startDate?, endDate?, budget? }` | 200 OK | 400, 401, 403, 404, 409 |
| DELETE | `/trips/:id` | None | 204 No Content | 401, 403, 404 |

The authenticated traveler ID is taken from the login token, not from the request body.

### 2.6 Trip Items

| Method | Path | Body | Success | Error statuses |
|---|---|---|---|---|
| GET | `/trips/:tripId/items` | None | 200 OK | 401, 403, 404 |
| POST | `/trips/:tripId/items` | `{ placeId, visitDate, visitOrder, notes? }` | 201 Created | 400, 401, 403, 404 |
| PATCH | `/trips/:tripId/items/:itemId` | `{ visitDate?, visitOrder?, estimatedCost?, notes? }` | 200 OK | 400, 401, 403, 404 |
| DELETE | `/trips/:tripId/items/:itemId` | None | 204 No Content | 401, 403, 404 |

When creating an item, the server copies the current Place estimatedCost into the TripItem. The client cannot choose the initial snapshot cost.

---

## 3. Authentication and Authorization

The system has two roles: `TRAVELER` and `ADMIN`.

| Route / Resource | Public | TRAVELER | ADMIN |
|---|---|---|---|
| Register | Yes | Yes | Yes |
| Login | Yes | Yes | Yes |
| GET categories | Yes | Yes | Yes |
| GET places | Yes | Yes | Yes |
| Create/update/delete categories | No | No | Yes |
| Create/update/delete places | No | No | Yes |
| GET own profile | No | Yes | Yes |
| List own trips | No | Yes | No |
| View own trip | No | Yes | No |
| Create trip | No | Yes | No |
| Update own trip | No | Yes | No |
| Delete own trip | No | Yes | No |
| Manage own TripItems | No | Yes | No |

**Authorization rules:**
- Public users can browse categories and places.
- Only authenticated administrators can manage categories and places.
- Only authenticated travelers can create and manage their own trips and TripItems.
- A traveler cannot access or modify another traveler's trip.
- Administrators do not access private traveler itineraries in the MVP.
- The server must verify ownership on every trip and TripItem operation.
- Authentication uses a token. The token determines the user's identity and role; clients cannot choose their own role or userId.

---

## 4. Common HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created |
| 204 | Resource deleted successfully; no response body |
| 400 | Invalid input or validation failure |
| 401 | Authentication required or invalid credentials |
| 403 | Authenticated user does not have permission |
| 404 | Resource not found |
| 409 | Conflict, such as duplicate email or deleting a referenced resource |

---

## 5. Business Rules

1. Email addresses must be unique.
2. Costs cannot be negative.
3. Trip budget must be greater than zero.
4. Trip endDate must be on or after startDate.
5. TripItem visitDate must be within its trip's date range.
6. A traveler can only manage their own trips and TripItems.
7. Deleting a trip deletes its TripItems.
8. A place cannot be deleted while referenced by TripItems.
9. Place estimatedCost is the current reference estimate.
10. TripItem estimatedCost stores a snapshot of the Place estimatedCost at creation.
11. Updating a Place estimate does not update existing TripItems.
12. Trip total cost is the sum of its TripItem estimatedCost values.
13. Remaining budget is the trip budget minus total estimated cost.
14. Itinerary items are ordered by visitDate and visitOrder.

---

## 6. Scope

The M2 backend will implement the API contract using NestJS, DTO validation, and PostgreSQL with Prisma.

The first development module will use in-memory data to demonstrate the controller, service, DTO, and validation structure before database integration.

Authentication and authorization are specified in this contract now; their implementation will follow the course schedule.
