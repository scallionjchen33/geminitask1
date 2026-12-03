# Q27 API Design - Bike Hire (model answer)

## Part A: Routes

### 1. List stations

| | |
| --- | --- |
| Method + route | `GET /stations` |
| Request | Header `token`. Optional query param `suburb` (string). |
| Success response | `200` `{ "stations": [ { "stationId": 1, "name": "Central", "suburb": "Sydney", "available": 4 } ] }` |
| Errors | `401` token missing or invalid |

### 2. Rent a bike

| | |
| --- | --- |
| Method + route | `POST /rentals` |
| Request | Header `token`. Body `{ "stationId": 1 }` |
| Success response | `200` `{ "rentalId": 7 }` |
| Errors | `400` stationId missing or not a number; `401` bad token; `404` no such station; `409` rider already has a bike out; `409` station has no bike available |

### 3. Return a bike

| | |
| --- | --- |
| Method + route | `POST /rentals/{rentalId}/return` |
| Request | Path param `rentalId`. Header `token`. Body `{ "stationId": 2 }` |
| Success response | `200` `{ "minutes": 75, "fee": 6 }` |
| Errors | `400` stationId invalid; `401` bad token; `403` the rental belongs to another rider; `404` no such rental or station; `409` rental already returned; `409` station has no free dock |

### 4. View my rental history

| | |
| --- | --- |
| Method + route | `GET /rentals` |
| Request | Header `token` |
| Success response | `200` `{ "rentals": [ { "rentalId": 7, "fromStationId": 1, "toStationId": 2, "start": 1700000000, "end": 1700004500, "fee": 6 } ] }` (most recent first; an unreturned rental has no end/fee) |
| Errors | `401` bad token |

### 5. Add a station (staff only)

| | |
| --- | --- |
| Method + route | `POST /stations` |
| Request | Header `token`. Body `{ "name": "Central", "suburb": "Sydney", "docks": 20 }` |
| Success response | `200` `{ "stationId": 3 }` |
| Errors | `400` name/suburb empty, or docks not a positive integer; `401` bad token; `403` caller is not staff |

## Part B

### (i)
`409 Conflict`. The request is well-formed (so not 400) and the rider is allowed to rent (so not 403); it fails only because of the current state of the system (they already hold a bike).

### (ii)
The token is looked up in the server's session store to find the user, and the user's record says whether they are staff. The check must be on the server because anyone can send HTTP requests directly (curl, Postman, a modified front end), so hiding a button gives no security.
