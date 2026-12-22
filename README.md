# KEPLER — Exoplanet Hunter & Habitability Analyzer

> *"Finding worlds hidden in the light of distant stars."*

**KEPLER** is an interactive, full-stack scientific platform for exploring confirmed exoplanets, analyzing genuine NASA Kepler telescope light curves for planetary transits, and evaluating potential planetary habitability with transparent scientific rigor.

---

## Core Scientific Principles
Unlike static astronomy dashboards, KEPLER performs real astronomical calculations and enforces strict scientific honesty:
* **Known vs. Estimated vs. Unknown:** Every habitability report explicitly separates measured NASA archive values, model-derived estimates (e.g., equilibrium temperature), and unmeasured factors (atmosphere, surface pressure, liquid water).
* **Candidates vs. Confirmed Planets:** A brightness dip in a light curve is not proof of a planet. KEPLER screens for false positives (low SNR, V-shaped eclipsing binary dips, and odd/even depth mismatches).
* **Data Provenance:** All datasets cite their original NASA archives and explicitly state modeling assumptions (such as Bond albedo).

---

## Key Features (v1.0 MVP)

### 1. Planet Explorer & Profiles
* Browse, search, and filter ~6,500 confirmed exoplanets synced from the **NASA Exoplanet Archive** (`pscomppars` table).
* Inspect planetary parameters, host-star properties, proportional Earth radius comparisons, and explicit `Unknown` indicators for missing measurements.

### 2. Habitability Explorer
* Computes **stellar luminosity**, **incident stellar flux ($S$)**, **equilibrium temperature ($T_{\text{eq}}$)**, and **Kopparapu et al. (2013/2014) Habitable Zone boundaries**.
* Interactive **Bond Albedo slider** to explore how planetary reflectivity shifts equilibrium temperature.
* Structured **Known / Estimated / Unknown** epistemic breakdown.

### 3. Planet Detective (Exoplanet Hunter)
* Run real **Box Least Squares (BLS)** transit detection on pre-fetched PDCSAP light curves from a curated catalog of 15–20 real **Kepler mission stars** (including confirmed multi-planet systems and known false positives).
* Interactive **Plotly.js** visualizations: Raw vs. Cleaned Light Curve, BLS Periodogram, and Phase-Folded Transit.
* Automated Signal-to-Noise Ratio (SNR) calculation and false-positive checklist.

---

## Architecture & Tech Stack

KEPLER uses a **Hybrid 3-Tier Service Architecture** separating web/API orchestration from scientific computing:

| Layer | Technologies | Responsibility |
| :--- | :--- | :--- |
| **Frontend** | React (JS), Vite, Tailwind CSS v4, Plotly.js | Observatory Dark Theme UI, interactive scientific charts, inline educational tooltips |
| **Main Backend (API Gateway)** | Node.js, Express.js, Mongoose | Single entry point for React, MongoDB CRUD, result caching, proxying math requests to Python |
| **Scientific Engine** | Python, FastAPI, NumPy, Pandas, SciPy, Astropy, Lightkurve | Pure astronomical computing: light-curve preprocessing, BLS periodograms, habitability physics |
| **Database** | MongoDB (MongoDB Atlas) | Confirmed exoplanet catalog, curated star metadata, cached habitability reports |

```text
React Frontend  --->  Node.js / Express (API Gateway)  --->  MongoDB Atlas
                                 |
                                 v
                      Python / FastAPI (Science Engine)
