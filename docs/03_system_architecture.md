# 03 — System Architecture

**Project Name:** KEPLER — Exoplanet Hunter & Habitability Analyzer  
**Version:** 1.0 (MVP)

---

## 1. High-Level Architecture Overview

KEPLER uses a **Hybrid 3-Tier Service Architecture** designed around separation of concerns:

| Layer                                | Technology                                                 | Core Responsibility                                                                                                                         |
| :----------------------------------- | :--------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------ |
| **Frontend (Client)**                | React.js (JavaScript), Vite, Tailwind CSS, Plotly.js       | User interface, interactive light-curve & periodogram charts, state management, and plain-English scientific tooltips.                      |
| **Main Backend (API Gateway)**       | Node.js, Express.js                                        | Single entry point for the frontend. Handles routing, input validation, MongoDB CRUD, result caching, and proxying math requests to Python. |
| **Scientific Engine (Microservice)** | Python, FastAPI, NumPy, Pandas, SciPy, Astropy, Lightkurve | Pure astronomical computing: light-curve cleaning, Box Least Squares (BLS) transit detection, and habitability physics.                     |
| **Database**                         | MongoDB (MongoDB Atlas)                                    | Stores synced NASA Exoplanet Archive records, curated Kepler star metadata, and cached analysis results.                                    |

_Why hybrid instead of pure Node.js or pure Python?_  
Node.js excels at fast, non-blocking web APIs and JSON/MongoDB workflows, while Python is the industry standard for astrophysics (`astropy`, `lightkurve`). Splitting them lets each language do what it is best at.

---

## 2. End-to-End Data Flows

### Flow A: Planet Explorer & Profiles (Fast Path — No Python Needed)

1. User searches or filters planets in the **React Frontend**.
2. React sends `GET /api/planets?search=Kepler-186` to **Node/Express**.
3. Node queries the `planets` collection in **MongoDB** (previously synced from NASA Exoplanet Archive).
4. Node returns paginated JSON directly to React.

### Flow B: Habitability Explorer (Cached Science Path)

1. User opens a planet's Habitability Report in **React**.
2. React sends `GET /api/habitability/:planetId` to **Node/Express**.
3. Node checks MongoDB's `habitability_reports` cache:
   - **Cache Hit:** Node immediately returns the saved report.
   - **Cache Miss:** Node fetches the planet/star parameters from MongoDB, sends them via HTTP `POST` to **Python/FastAPI** (`/analyze/habitability`), receives the calculated flux, $T_{\text{eq}}$, HZ status, and _Known/Estimated/Unknown_ breakdown, saves it to MongoDB, and returns it to React.

### Flow C: Planet Detective (Transit Analysis Path)

1. User selects one of the 15–20 curated Kepler stars in **React** and clicks **Run Transit Search**.
2. React sends `POST /api/transits/analyze` (with `starId` and optional period bounds) to **Node/Express**.
3. Node forwards the request to **Python/FastAPI** (`/analyze/transit`).
4. Python loads the pre-fetched local CSV/Parquet light curve for that star, runs preprocessing (normalize, sigma-clip, flatten), executes **Box Least Squares (BLS)**, and computes SNR and false-positive flags.
5. Python downsamples/formats the arrays into lightweight JSON (no Matplotlib images) and returns them to Node.
6. Node passes the JSON to **React**, which renders interactive **Plotly.js** charts (Raw vs. Cleaned Light Curve, BLS Periodogram, Phase-Folded Transit).

---

## 3. Project Directory Structure

```text
KEPLER/
├── frontend/                  # React + Vite (JavaScript)
│   ├── public/                # Static icons and favicons
│   └── src/
│       ├── components/        # Reusable UI pieces (Navbar, PlanetCard, PlotlyChart)
│       ├── pages/             # Route-level views (Home, Explore, PlanetProfile, Detective)
│       ├── services/          # Axios/Fetch wrappers that talk ONLY to Node/Express
│       ├── hooks/             # Custom React hooks (e.g., useFetch, useDebounce)
│       ├── utils/             # Formatting helpers (rounding, units, epistemic badges)
│       ├── App.jsx            # Main router and layout
│       └── main.jsx           # React entry point
│
├── backend/                   # Node.js + Express (API Gateway)
│   └── src/
│       ├── config/            # DB connection and environment variables
│       ├── routes/            # URL definitions (planets.routes.js, transits.routes.js)
│       ├── controllers/       # Request/response logic for each route
│       ├── services/          # Business logic & HTTP client calling Python FastAPI
│       ├── models/            # Mongoose schemas (Planet, Star, AnalysisCache)
│       ├── middleware/        # Error handling, request validation, rate limiting
│       └── server.js          # Express app entry point
│
├── science-engine/            # Python + FastAPI (Scientific Microservice)
│   ├── data/
│   │   └── lightcurves/       # Pre-fetched CSV/Parquet files for 15-20 Kepler stars
│   ├── science/               # PURE PYTHON (Zero FastAPI imports — reusable anywhere)
│   │   ├── preprocessing.py   # NaN removal, normalization, sigma clipping, flattening
│   │   ├── transit_bls.py     # Box Least Squares, phase folding, SNR, false positives
│   │   └── habitability.py    # Luminosity, flux, T_eq, Kopparapu HZ equations
│   ├── api/                   # FastAPI web layer (thin wrapper around science/)
│   │   ├── routes.py          # /analyze/transit and /analyze/habitability endpoints
│   │   └── schemas.py         # Pydantic request/response validation models
│   ├── scripts/               # Standalone data-sync & lightcurve pre-fetch scripts
│   ├── tests/                 # Pytest scientific validation tests (Earth, Kepler-186f)
│   ├── main.py                # FastAPI app entry point
│   └── requirements.txt       # Pinned Python dependencies
│
├── docs/                      # Engineering documentation (01 to 07)
├── .gitignore                 # Excludes node_modules, .venv, .env, __pycache__
└── README.md                  # Project overview and local setup guide
```
