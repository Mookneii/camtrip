
# CamTrip Entity Relationship Diagram

## Entities and Relationships

```mermaid
erDiagram
    USER ||--o{ TRIP : owns
    CATEGORY ||--o{ PLACE : contains
    TRIP ||--o{ TRIP_ITEM : includes
    PLACE ||--o{ TRIP_ITEM : appears_in

    USER {
        int id PK
        string name
        string email UK
        string passwordHash
        enum role
        datetime createdAt
    }

    CATEGORY {
        int id PK
        string name UK
        string description
    }

    PLACE {
        int id PK
        int categoryId FK
        string name
        string province
        string description
        decimal estimatedCost
        string imageUrl
    }

    TRIP {
        int id PK
        int userId FK
        string title
        date startDate
        date endDate
        decimal budget
        datetime createdAt
    }

    TRIP_ITEM {
        int id PK
        int tripId FK
        int placeId FK
        date visitDate
        int visitOrder
        decimal estimatedCost
        string notes
    }
```

## Relationship Explanation

| Relationship | Cardinality | Explanation |
|---|---|---|
| User → Trip | 1-to-many | One user can own multiple trips. |
| Category → Place | 1-to-many | One category can contain multiple places. |
| Trip → TripItem | 1-to-many | One trip can contain multiple itinerary items. |
| Place → TripItem | 1-to-many | One place can appear in multiple itinerary items. |
| Trip ↔ Place | Many-to-many | A trip can include multiple places, and a place can appear in multiple trips. `TripItem` resolves this relationship. |

## Important Database Rules

- Every trip belongs to one user.
- Every place belongs to one category.
- Every trip item belongs to one trip and references one place.
- Deleting a trip also deletes its trip items.
- A place cannot be deleted while it is referenced by a trip item.
- `TripItem.estimatedCost` stores a snapshot of the place's estimated cost when the item is created.
