# FINAL MARKS AUDIT — ITUE301 Set A: SwiftParcel

Audit conducted strictly against all requirements of Tasks 1–5 and Phases 8–11.

| Task | Requirement | Implementation File | Testing Evidence | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Task 1** | React Router (`/`, `/book`, `/my-parcels`, `/agent`) | `frontend/src/App.jsx` | Verified routes & redirects in Chrome CDP | **COMPLETE** |
| **Task 1** | `AuthContext` with `login()` & `logout()` | `frontend/src/context/AuthContext.jsx` | Tested login/logout & localStorage persistence | **COMPLETE** |
| **Task 1** | `ProtectedRoute` redirecting unauth to `/` & non-agent to `/my-parcels` | `frontend/src/components/ProtectedRoute.jsx` | Verified route guards | **COMPLETE** |
| **Task 1** | `NavBar` using React Router `Link` | `frontend/src/components/NavBar.jsx` | Rendered in `screenshots/1_my_parcels_page.png` | **COMPLETE** |
| **Task 1** | `ParcelCard` (6 props, color badge map, `EXPRESS` tag, conditional Cancel) | `frontend/src/components/ParcelCard.jsx` | Rendered in `screenshots/1_my_parcels_page.png` | **COMPLETE** |
| **Task 1** | `BookParcelPage` (controlled inputs, render-derived charge) | `frontend/src/pages/BookParcelPage.jsx` | Charge formula verified (`Math.round`), no derived state | **COMPLETE** |
| **Task 2** | `MyParcelsPage` (`useEffect`, Bearer token, loading, exact error, 401 logout, client filter, cancel state update) | `frontend/src/pages/MyParcelsPage.jsx` | Rendered 3 cards + filter in Chrome CDP | **COMPLETE** |
| **Task 2** | Lazy-loaded `AgentPanel` (`React.lazy`, `Suspense`, `"Loading agent tools…"`) | `frontend/src/App.jsx`, `frontend/src/pages/AgentPanel.jsx` | Before (`276.39 kB`) vs After (`275.63 kB` + `AgentPanel-HLiEcHb6.js` `2.08 kB`); Slow 3G CDP verified | **COMPLETE** |
| **Task 2** | Chrome DevTools Network tab Slow 3G screenshot | `screenshots/` | CDP verified chunk deferral; desktop DevTools UI screenshot needs manual capture | **PARTIAL (Manual PNG needed)** |
| **Task 3** | All 8 REST endpoints under `/api/v1` | `backend/routes/*.js`, `backend/controllers/*.js` | 22/22 API integration tests passed | **COMPLETE** |
| **Task 3** | `requestLogger`, `authGuard`, `authorize`, `validateParcel`, 404, `errorHandler` | `backend/middleware/*.js`, `backend/server.js` | Verified middleware order & status codes (`200/201/400/401/403/404/409`) | **COMPLETE** |
| **Task 3** | `bcrypt` password hashing & 1h JWT (`id`, `role`), `customer` default on register | `backend/controllers/authController.js` | Verified forced `customer` role, no password in response, 401 on wrong password | **COMPLETE** |
| **Task 4** | 3 Mongoose models (`Customer`, `Hub`, `Parcel`) + compound index `{ customerId: 1, createdAt: -1 }` | `backend/models/*.js` | Seeded & queried in live MongoDB (`127.0.0.1/swiftparcel`) | **COMPLETE** |
| **Task 4** | Hub seeding (4 hubs, 1 `isOperational: false`) | `backend/seed/seedHubs.js` | Executed `node seed/seedHubs.js` | **COMPLETE** |
| **Task 4** | Booking rules, ownership check, strict status progression, DB error mapping (`400`/`409`) | `backend/controllers/parcelController.js`, `backend/middleware/errorHandler.js` | Tested non-op hub `400`, nonexistent hub `404`, `CastError` `400`, dup key `409`, `403` ownership, status progression | **COMPLETE** |
| **Task 5** | `node-cache` (60s TTL, `hubs:all`, `X-Cache: MISS/HIT`, `PATCH` invalidation) | `backend/config/cache.js`, `backend/controllers/hubController.js` | 3 MISS (`14.89 ms` avg) + 3 HIT (`9.02 ms` avg) measured | **COMPLETE** |
| **Task 5** | `ParcelEventEmitter` + 2s non-blocking `[NOTIFY] start/done` | `backend/events/parcelEvents.js`, `backend/listeners/notificationListener.js` | Verified `[HTTP] ... 201` logged before `[NOTIFY] done` (2s later) | **COMPLETE** |
| **Task 5** | Scaling analysis (3 instances, Redis, RabbitMQ, stateless design) | `README.md`, `report/24DCS007_SetA_Report.pdf` | Documented in README and PDF report | **COMPLETE** |
| **Phase 9** | 9 Screenshots in `screenshots/` | `screenshots/1_my_parcels_page.png` | Screenshot 1 captured via real Chrome; Screenshots 2–9 require desktop window capture on laptop | **PARTIAL (Manual PNGs 2–9 needed)** |
| **Phase 10** | `README.md` & `report/24DCS007_SetA_Report.pdf` | `README.md`, `report/24DCS007_SetA_Report.pdf` | Generated with Roll No 24DCS007 & Batch A | **COMPLETE** |
| **Phase 11** | Git repository initialized, `.gitignore` excluding `.env` & `node_modules` | `.git/`, `.gitignore` | Initialized & committed locally; awaiting user's RollNo/Batch & approval to push | **COMPLETE (Local)** |
