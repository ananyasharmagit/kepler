# 01 — Product Requirements Document (PRD)
**Project Name:** KEPLER — Exoplanet Hunter & Habitability Analyzer  
**Tagline:** *Finding worlds hidden in the light of distant stars.*  
**Version:** 1.0 (MVP)

---

## 1. Purpose & Problem Statement
As of December 2026, NASA's Exoplanet Archive lists **6,477 confirmed exoplanets**, and space telescopes like Kepler and TESS have recorded millions of stellar brightness measurements. However, this data is split across two extremes:
1. **Research-grade archives** (e.g., NASA Exoplanet Archive, MAST) that require specialized astronomy knowledge and tools to query.
2. **Surface-level astronomy websites** that display static facts without showing *how* planets are detected or *why* habitability estimates remain uncertain.

**KEPLER** bridges this gap by combining genuine astronomical data analysis with transparent, beginner-friendly scientific explanations.

---

## 2. Target Audience
* **Primary:** High school and undergraduate students curious about space, data science, or astrophysics, with **no prior astronomy background**.
* **Secondary:** Amateur astronomy enthusiasts and technical reviewers evaluating the engineering and scientific rigor of the platform.

---

## 3. Core Scientific Principles (Non-Negotiable)
1. **No False Certainty:** Every habitability report must explicitly separate data into **Known** (measured), **Estimated** (calculated from models), and **Unknown** (missing atmospheric/surface data).
2. **Candidates vs. Confirmed Planets:** A brightness dip in a light curve is *not* proof of a planet. The platform must explain false positives (e.g., eclipsing binary stars, stellar spots, instrument noise).
3. **No Life Detection Claims:** Being in the habitable zone only indicates the potential for liquid water under assumed atmospheric conditions—never the presence of life.
4. **Data Provenance:** Every dataset and calculation must cite its source archive and underlying assumptions.

---

## 4. MVP Scope (Version 1.0)

### Module A: Planet Explorer & Profiles
* **Goal:** Allow users to browse, search, and inspect confirmed exoplanets from the NASA Exoplanet Archive (queried via the TAP API `pscomppars` composite table).
* **Inputs:** Search query (planet or host star name), basic filters (discovery method, radius range, orbital period).
* **Outputs:** Paginated planet list and a detailed **Planet Profile** showing planetary parameters, host star properties, and missing-data indicators.

### Module B: Habitability Explorer
* **Goal:** Evaluate whether a confirmed exoplanet could potentially support surface liquid water and compare it with Earth.
* **Inputs:** Selected exoplanet's orbital distance, radius, and host star's temperature/luminosity.
* **Outputs:**
  * Calculated **stellar flux** (energy received relative to Earth).
  * Estimated **equilibrium temperature** (assuming a stated albedo and no greenhouse effect).
  * **Habitable Zone (HZ) status** (inner edge, habitable zone, outer edge).
  * Side-by-side **Earth Comparison**.
  * Structured **Known / Estimated / Unknown** breakdown.

### Module C: Planet Detective (Exoplanet Hunter)
* **Goal:** Let users run real transit-detection analysis on genuine Kepler telescope brightness data.
* **Inputs:** User selects a star from a **curated catalog of 15–20 real Kepler stars** (including confirmed multi-planet systems and known false positives to prevent live-download timeouts).
* **Outputs:**
  * Interactive raw vs. cleaned **light curve** (Plotly.js).
  * **Box Least Squares (BLS) periodogram** identifying recurring dips.
  * Phase-folded transit plot showing the detected dip.
  * Estimated **orbital period**, **transit depth**, **planet-to-star radius ratio**, and **Signal-to-Noise Ratio (SNR)**.
  * Plain-English verdict explaining whether the signal looks like a strong candidate or a potential false positive.

### Module D: Inline Educational Layer
* **Goal:** Make every chart and metric understandable without leaving the page.
* **Implementation:** Contextual tooltips and expandable "How is this calculated?" notes embedded directly inside results.

---

## 5. Out of Scope for V1.0 (Deferred to V2.0)
* Live, arbitrary star downloads from NASA's MAST archive (requires asynchronous background job queues).
* User authentication, accounts, and saved analyses.
* Hypothetical atmosphere / greenhouse-effect simulator.
* Dedicated standalone "Learn" curriculum page and downloadable PDF reports.
* TypeScript migration (V1 uses React + JavaScript for development velocity).

---

## 6. Success Criteria for MVP
* A user with zero astronomy background can open a Kepler star, run BLS transit detection, and understand *why* a dip suggests a planet in under 2 minutes.
* All scientific outputs (equilibrium temperature, orbital period, transit depth) match published NASA Exoplanet Archive values within acceptable modeling tolerance.
* The full-stack application (React frontend, Node/Express API, Python/FastAPI science engine, MongoDB) is deployed live and responds without timeouts.