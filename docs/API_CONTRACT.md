# CamTrip API access contract

All routes are under `/api`. Send protected requests with `Authorization: Bearer <accessToken>`. Tokens are HS256 JWTs with an eight hour expiry. Register and login return `{ user, accessToken }`; public registration always assigns `TRAVELER`. Passwords are stored with argon2id.

| Method and route | Login | Required role / ownership | 403 behavior |
| --- | --- | --- | --- |
| `POST /auth/register` | No | Any visitor; role is always `TRAVELER` | None |
| `POST /auth/login` | No | Any visitor | None |
| `GET /categories`, `GET /categories/:id` | No | Public read | None |
| `POST /categories` | Yes | `ADMIN` | `TRAVELER` receives 403 |
| `GET /places`, `GET /places/:id` | No | Public read | None |
| `POST /places` | Yes | `ADMIN` | `TRAVELER` receives 403 |
| `GET /trips` | Yes | Own trips; `ADMIN` sees all | None; results are owner filtered |
| `POST /trips` | Yes | Creates a trip for the authenticated user | None |
| `GET /trips/:id` | Yes | Trip owner or `ADMIN` | 403 when another traveler owns the trip |
| `PATCH /trips/:id` | Yes | Trip owner or `ADMIN` | 403 when another traveler owns the trip |
| `DELETE /trips/:id` | Yes | Trip owner or `ADMIN` | 403 when another traveler owns the trip |
| `GET /trips/:id/items` | Yes | Trip owner or `ADMIN` | 403 when another traveler owns the trip |
| `POST /trips/:id/items` | Yes | Trip owner or `ADMIN` | 403 when another traveler owns the trip |
| `DELETE /trip-items/:id` | Yes | Owner of the parent trip or `ADMIN` | 403 when another traveler owns the parent trip |

Missing, invalid, and expired bearer tokens return 401. An authenticated user with the wrong role or a user attempting to access another traveler's trip returns 403. Validation errors return 400, duplicate registration returns 409, and missing resources return 404. Trip list results are filtered to the signed-in owner, so another traveler's trips are not disclosed there.

To grant an account the admin role for local development, register normally and promote it through PostgreSQL:

```sql
UPDATE "User" SET role = 'ADMIN' WHERE email = 'admin@example.com';
```

There is intentionally no public route for creating admin accounts or changing account roles.
