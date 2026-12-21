# 07 — Development Roadmap

**Project Name:** KEPLER — Exoplanet Hunter & Habitability Analyzer  
**Version:** 1.0 (MVP)

---

## How to Use This Roadmap

- Complete **one milestone at a time**. Do not start the next milestone until the current one passes its **Definition of Done**.
- Make small, meaningful Git commits at the end of each task (e.g., `feat(backend): add GET /api/planets pagination`).

---

## Milestone 1: Repository & Project Skeleton

**Goal:** Set up a clean monorepo with React, Node/Express, and MongoDB Atlas connected.

- [ ] Initialize Git repository (`KEPLER/`) and push `docs/01` through `docs/07` + `.gitignore` + `README.md`.
- [ ] Create a free **MongoDB Atlas** cluster and save the connection string in `backend/.env`.
- [ ] Initialize `frontend/` with **Vite + React (JS) + Tailwind CSS** and verify it runs locally.
- [ ] Initialize `backend/` with **Node.js + Express + Mongoose** and connect to MongoDB Atlas.
- [ ] Build `GET /api/health` in Node.js and verify React can fetch and display it.

**Definition of Done:** Running `frontend` and `backend` locally shows a green `"Database Connected"` status in the browser with zero CORS errors.

---

## Milestone 2: NASA Data Sync & Planet Explorer (Backend)

**Goal:** Populate MongoDB with real confirmed exoplanets and serve them through clean APIs.

- [ ] Write a standalone Python script (`science-engine/scripts/sync_nasa_planets.py`) to fetch NASA Exoplanet Archive (`pscomppars`), convert missing values to `null`, and upsert into MongoDB `planets`.
- [ ] Create the Mongoose `Planet` model (`backend/src/models/Planet.js`) with indexes on `slug`, `planet_name`, and `discovery_method`.
- [ ] Implement `GET /api/planets` (search, filter by method/radius, pagination).
- [ ] Implement `GET /api/planets/:slug` (single planet profile + `404` handling).
- [ ] Test all endpoints using Postman, Thunder Client, or `curl`.

**Definition of Done:** MongoDB contains ~6,500 real NASA exoplanets, and `GET /api/planets?search=Kepler-186` returns clean, paginated JSON.

---

## Milestone 3: Planet Explorer & Profile UI (Frontend)

**Goal:** Build the Observatory Dark Theme UI so users can browse and inspect real planets.

- [ ] Set up React Router (`/`, `/explore`, `/planets/:slug`, `/detective`) and sticky Navbar.
- [ ] Build the Homepage (`/`) with Hero section, two pillar cards, and NASA provenance strip.
- [ ] Build the **Planet Explorer** (`/explore`) with search bar, filter dropdowns, skeleton loaders, and pagination.
- [ ] Build the base **Planet Profile** (`/planets/:slug`) showing planetary/stellar parameters, explicit `Unknown` labels for `null` values, and the proportional **Earth Radius Comparison** graphic.

**Definition of Done:** A user can search for _Kepler-186 f_, click into its profile, and see all measured NASA data clearly formatted on desktop and mobile.

---

## Milestone 4: Habitability Engine (Python + Integration)

**Goal:** Introduce the Python/FastAPI microservice and power the Habitability Explorer.

- [ ] Set up `science-engine/` virtual environment (`.venv`) and install `fastapi`, `uvicorn`, `numpy`, `pydantic`, `pytest`.
- [ ] Implement pure physics functions in `science-engine/science/habitability.py` (Luminosity, Flux, $T_{\text{eq}}$, Kopparapu HZ boundaries, Size Class).
- [ ] Write `pytest` unit tests validating **Earth**, **Venus**, **Mars**, and **Kepler-186 f** against published values.
- [ ] Expose `POST /internal/analyze/habitability` in FastAPI (`api/routes.py`).
- [ ] Connect Node.js (`GET /api/habitability/:slug`) to Python via `axios` with MongoDB caching (`habitability_reports` collection).
- [ ] Upgrade the Frontend Planet Profile with the **Habitable Zone 1D Track**, **Bond Albedo slider**, and **Known / Estimated / Unknown** 3-column epistemic grid.

**Definition of Done:** Opening any confirmed planet displays its cached or freshly calculated Habitability Report, and moving the albedo slider updates $T_{\text{eq}}$ live.

---

## Milestone 5: Planet Detective (Transit Detection Engine)

**Goal:** Build the flagship scientific feature—real Box Least Squares (BLS) transit hunting on Kepler light curves.

- [ ] Install `lightkurve`, `astropy`, `scipy`, and `pandas` in `science-engine/`.
- [ ] Write a pre-fetch script (`scripts/fetch_curated_stars.py`) to download PDCSAP light curves for **15–20 curated Kepler stars** (including confirmed planets like Kepler-22, Kepler-186, Kepler-10, plus 3–4 known eclipsing-binary false positives) and seed `curated_stars` in MongoDB.
- [ ] Implement `science/preprocessing.py` (NaN removal, normalization, upward sigma clipping, Savitzky-Golay flattening).
- [ ] Implement `science/transit_bls.py` (BLS periodogram, phase folding, transit depth, $R_p$, SNR, and false-positive flags).
- [ ] Validate period recovery against **Kepler-22b** and **Kepler-10b** via `pytest`.
- [ ] Expose `POST /internal/analyze/transit` in FastAPI (downsampling chart arrays to ~2,000 points).
- [ ] Connect Node.js (`GET /api/transits/stars` and `POST /api/transits/analyze`).
- [ ] Build the **Planet Detective** workspace (`/detective`) in React with the star selector, BLS controls, verdict card, false-positive checklist, and 3 interactive **Plotly.js** charts.

**Definition of Done:** A user can select a Kepler star, run BLS transit detection, inspect the raw vs. cleaned light curve, periodogram, and phase-folded dip, and understand why a signal is a strong candidate or a false positive.

---

## Milestone 6: Testing, Polish & Live Deployment

**Goal:** Harden error handling, verify responsiveness, and deploy all 4 layers live.

- [ ] Add inline `?` tooltips and _"How is this calculated?"_ drawers across Habitability Explorer and Planet Detective.
- [ ] Add the Render cold-start loading banner for requests exceeding 3 seconds.
- [ ] Test edge cases: planets with missing star data (`422`), invalid slugs (`404`), and invalid BLS period ranges (`400`).
- [ ] Deploy **Python Science Engine** to Render (verify RAM stays under 512 MB).
- [ ] Deploy **Node.js Backend** to Render (configure `SCIENCE_ENGINE_URL`, `MONGO_URI`, and `X-Internal-API-Key`).
- [ ] Deploy **React Frontend** to Vercel and run a full end-to-end smoke test on the live URL.
- [ ] Finalize `README.md` with architecture diagram, screenshots, and local setup instructions.

**Definition of Done:** KEPLER is live on a public URL, scientifically validated, and ready to demo in technical interviews.
