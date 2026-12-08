# SwiftParcel — Courier Booking & Tracking System (ITUE301 Set A)

## Project Overview
SwiftParcel is a full-stack courier booking and tracking web application built for the **ITUE301 Advanced Web Development Frameworks Practical Examination (Set A)**. Customers can register, log in, calculate live parcel charges, book parcels from operational hubs, filter their bookings by status, and cancel booked parcels. Agents can access a lazy-loaded operations panel to advance parcel delivery statuses.

---

## Technologies Used
- **Frontend:** React 19, Vite 6, React Router v7
- **Backend:** Node.js, Express.js v5
- **Database:** MongoDB, Mongoose ODM
- **Authentication & Security:** `bcrypt`, `jsonwebtoken` (JWT, 1-hour expiry)
- **Caching & Events:** `node-cache` (60s TTL), Node.js `EventEmitter`

---

## Folder Structure
```text
AWDFEXAM/
├── frontend/
│   ├── src/
│   │   ├── components/       # NavBar, ParcelCard, ProtectedRoute
│   │   ├── pages/            # LoginPage, BookParcelPage, MyParcelsPage, AgentPanel
│   │   ├── context/          # AuthContext
│   │   ├── services/         # api.js (VITE_API_URL wrapper)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env
├── backend/
│   ├── config/               # db.js, cache.js
│   ├── models/               # Customer.js, Hub.js, Parcel.js
│   ├── controllers/          # authController.js, hubController.js, parcelController.js
│   ├── routes/               # authRoutes.js, hubRoutes.js, parcelRoutes.js
│   ├── middleware/           # requestLogger.js, authGuard.js, authorize.js, validateParcel.js, errorHandler.js
│   ├── events/               # parcelEvents.js
│   ├── listeners/            # notificationListener.js
│   ├── seed/                 # seedHubs.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── screenshots/
├── report/
├── README.md
├── .env.example
├── .gitignore
├── FINAL_MARKS_AUDIT.md
└── submission-details.txt
```

---

## Setup & Installation

### 1. MongoDB Setup
Ensure MongoDB Server is running locally on `mongodb://127.0.0.1:27017/swiftparcel`.

### 2. Environment Variables
Copy `.env.example` values into `backend/.env` and `frontend/.env`:
- `backend/.env`: `PORT=5000`, `MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel`, `JWT_SECRET=...`, `JWT_EXPIRES_IN=1h`
- `frontend/.env`: `VITE_API_URL=http://localhost:5000`

### 3. Backend Installation, Seed & Startup
```bash
cd backend
npm install
node seed/seedHubs.js
```
Start the backend using either:
```bash
node server.js
```
or:
```bash
npm start
```
The seed script creates 4 hubs (3 operational, 1 non-operational) and a demo agent account (`agent@swiftparcel.com` / `Agent@123`).

### 4. Frontend Installation & Startup
```bash
cd frontend
npm install
npm run dev
```
The frontend runs on `http://localhost:5173`.

---

## API Endpoints (`/api/v1`)

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/v1/auth/register` | Public | Register a new customer (always assigns `customer` role) |
| `POST` | `/api/v1/auth/login` | Public | Authenticate user and return 1h JWT (`id`, `role`) |
| `GET` | `/api/v1/hubs` | Public | List all hubs (60s `node-cache`, `X-Cache: MISS/HIT`) |
| `PATCH` | `/api/v1/hubs/:id` | Agent / Admin | Update hub and invalidate `hubs:all` cache |
| `POST` | `/api/v1/parcels` | Customer (JWT) | Book parcel, compute charge server-side, emit `parcel-booked` |
| `GET` | `/api/v1/parcels/my` | Customer (JWT) | List logged-in customer's parcels newest first |
| `PATCH` | `/api/v1/parcels/:id/cancel` | Owner (JWT) | Cancel a `booked` parcel (ownership verified) |
| `PATCH` | `/api/v1/parcels/:id/status` | Agent / Admin | Advance status (`booked` -> `in-transit` -> `out-for-delivery` -> `delivered`) |

### Richardson Maturity Model
This API is at **Richardson Maturity Model Level 2**. It models distinct domain resources (`/api/v1/hubs`, `/api/v1/parcels`, `/api/v1/auth`) and uses standard HTTP verbs (`GET`, `POST`, `PATCH`) with semantic status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`), without implementing HATEOAS hypermedia controls (Level 3).

---

## Bundle-Size Comparison (Lazy Loading `AgentPanel`)

| Build Stage | Main JS Bundle | Separate `AgentPanel` Chunk | Gzip (Main / AgentPanel) |
| :--- | :--- | :--- | :--- |
| **Before `React.lazy()`** | `dist/assets/index-CHpi-ARS.js` (**276.39 kB**) | None (bundled in main) | `87.35 kB` / — |
| **After `React.lazy()`** | `dist/assets/index-Ceupo5k2.js` (**275.63 kB**) | `dist/assets/AgentPanel-HLiEcHb6.js` (**2.08 kB**) | `87.43 kB` / `0.90 kB` |

---

## Cache Performance Table (`GET /api/v1/hubs`)
Measured across 6 actual HTTP requests (cache invalidated via `PATCH /api/v1/hubs/:id` before each MISS):

| Trial | Cache MISS (ms) | Cache HIT (ms) |
| :--- | :---: | :---: |
| 1 | 16.72 | 1.26 |
| 2 | 14.60 | 12.86 |
| 3 | 13.34 | 12.93 |
| **Average** | **14.89 ms** | **9.02 ms** |

---

## Scaling Analysis (Multi-Instance Deployment)
1. **Why local `node-cache` fails across 3 instances:** Each Node.js process maintains its own isolated in-memory `node-cache` dictionary. When `PATCH /api/v1/hubs/:id` hits Instance 1 and calls `cache.del('hubs:all')`, Instances 2 and 3 still serve stale hub data until their local 60-second TTL expires.
2. **Why in-process `EventEmitter` is not distributed:** `ParcelEventEmitter` only dispatches events within the single Node.js process that emitted them. Other instances cannot subscribe to events emitted elsewhere, and if the process restarts during the 2-second notification delay, in-flight notifications are lost.
3. **Redis for shared caching:** Replacing `node-cache` with a centralized **Redis** cluster gives all 3 instances a single source of truth; invalidating `hubs:all` on any instance immediately invalidates it for all instances.
4. **RabbitMQ / Message Broker for distributed events:** Publishing `parcel-booked` messages to **RabbitMQ** (or Kafka/SQS) decouples booking from SMS delivery, persists messages durably, and load-balances notification workers independently.
5. **Stateless service design:** With JWTs for auth, MongoDB for persistence, Redis for shared cache, and RabbitMQ for async jobs, Express instances hold zero local state and can scale horizontally behind a load balancer.

---

## Testing Results
All 22 automated API integration tests passed against live Express + MongoDB:
- Registration (201, forced `customer` role, no password exposed) & duplicate email (`409`)
- Login (`200`), invalid password (`401`), and `authGuard` (`401` without token)
- Hub listing (`200`), 3x `X-Cache: MISS`, 3x `X-Cache: HIT`, and cache invalidation
- Parcel booking (`201`), server-side charge (`₹150` express 2.5kg, `₹110` standard 3kg, client charge ignored)
- Rejection of non-operational hub (`400`), nonexistent hub (`404`), invalid input (`400`), and `CastError` (`400`)
- Customer parcel listing (`200`, sorted newest first, `originHubId` populated)
- Ownership protection on cancel (`403`), valid cancel (`200`), agent role protection (`403`)
- Strict status progression (`booked -> in-transit -> out-for-delivery -> delivered`) and rejection of skipped/backward transitions (`400`)
- Asynchronous `[NOTIFY] start` / `[NOTIFY] done` (2s delay) completing after `POST /api/v1/parcels` `201` response
- Chrome CDP verification: `AgentPanel` chunk NOT loaded on `/my-parcels`, loaded on `/agent` under Slow 3G (`AgentPanel-HLiEcHb6.js`)
