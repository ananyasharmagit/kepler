# 06 — UI/UX Design Specification

**Project Name:** KEPLER — Exoplanet Hunter & Habitability Analyzer  
**Design Tool:** Figma  
**CSS Framework:** Tailwind CSS  
**Charting Library:** Plotly.js  
**Version:** 1.0 (MVP)

---

## 1. Design Philosophy

- **Instrument-Grade Clarity:** Prioritize readability, clean alignment, and data hierarchy over decorative space graphics or heavy animations.
- **Progressive Disclosure:** Show the plain-English conclusion first, with expandable _"How is this calculated?"_ drawers and inline tooltips (`?`) for users who want the underlying physics.
- **Honest Visuals:** Missing data (`null`) is displayed explicitly as `Unknown`—never as `0` or a blank space.

---

## 2. Visual Design System

### 2.1 Color Palette (Observatory Dark Theme)

| Role                   | Hex Code  | Tailwind Equivalent  | Usage                                           |
| :--------------------- | :-------- | :------------------- | :---------------------------------------------- |
| **Primary Background** | `#0B1020` | Custom / `slate-950` | Main page canvas                                |
| **Surface / Card**     | `#131B2E` | `slate-900`          | Cards, panels, chart containers                 |
| **Border / Divider**   | `#243049` | `slate-800`          | Subtle 1px card borders and table lines         |
| **Primary Text**       | `#F1F5F9` | `slate-100`          | Headings and primary values                     |
| **Secondary Text**     | `#94A3B8` | `slate-400`          | Labels, units, captions                         |
| **Primary Accent**     | `#38BDF8` | `sky-400`            | Primary buttons, active links, main data traces |
| **Secondary Accent**   | `#818CF8` | `indigo-400`         | Secondary highlights, BLS periodogram peaks     |

### 2.2 Epistemic Status Colors (Scientific Honesty)

Used consistently across badges, tables, and Habitability Reports:

- **Known (Measured):** `#10B981` (`emerald-500`) — Verified NASA archive measurements.
- **Estimated (Model-Derived):** `#F59E0B` (`amber-500`) — Calculated values ($T_{\text{eq}}$, flux, HZ status).
- **Unknown (Unmeasured):** `#64748B` (`slate-500`) — Missing parameters (atmosphere, surface pressure, life).
- **False Positive / Warning:** `#F43F5E` (`rose-500`) — Low SNR, V-shaped dip, or odd/even mismatch flags.

### 2.3 Typography

- **UI & Headings:** `Inter` (clean, legible sans-serif).
- **Scientific Numbers, Units & Equations:** `JetBrains Mono` (tabular numerals so columns of numbers align cleanly in tables and readouts).

---

## 3. Navigation & Information Architecture (V1.0)

A single, sticky top navigation bar (`64px` height):

- **Left:** KEPLER logo + subtle tagline.
- **Center/Right:**
  1. `Explore` (`/explore`) — Planet Explorer.
  2. `Planet Detective` (`/detective`) — Transit Detection Engine.
  3. `About / Methodology` (Modal or footer link summarizing data sources & scientific rules).

_(Note: Planet Profiles and the Habitability Explorer are accessed by clicking any planet at `/planets/:slug`.)_

---

## 4. MVP Page Layouts (Figma Wireframe Guide)

### 4.1 Homepage (`/`)

- **Hero Section:** Bold headline (_"Finding worlds hidden in the light of distant stars"_), 2-sentence explanation of KEPLER, and two primary CTA buttons: **Explore Confirmed Planets** and **Launch Planet Detective**.
- **Two Pillar Cards:** Side-by-side overview of **Planet Detective** (transit light-curve analysis) and **Habitability Explorer** (flux, $T_{\text{eq}}$, and Habitable Zone analysis).
- **Archive Provenance Strip:** Compact footer bar citing NASA Exoplanet Archive & NASA MAST Archive.

### 4.2 Planet Explorer (`/explore`)

- **Top Control Bar:** Search input (by planet or host star name) + filter dropdowns (`Discovery Method`, `Planet Size Class`).
- **Results Grid/Table:** Clean cards or scannable table rows showing:
  - Planet Name & Host Star
  - Discovery Method & Year
  - Radius ($R_\oplus$) & Orbital Period (days)
  - Quick button: **Inspect & Analyze →**
- **Pagination Bar:** Previous / Next controls with total result count (`Showing 1–20 of 6,477`).

### 4.3 Planet Profile & Habitability Explorer (`/planets/:slug`)

Organized into four clear vertical sections:

1. **Header Banner:** Planet name, host star name, discovery metadata, and a quick **Earth Comparison** visual (two proportional circles comparing planet radius vs. Earth radius).
2. **Habitable Zone Diagram:** A clean horizontal 1D track showing the star on the left, shaded **Optimistic** and **Conservative Habitable Zones**, and a marker showing where this planet orbits (in AU).
3. **Interactive Assumption Control:** A compact **Bond Albedo slider** (default `0.3`, range `0.0–0.9`) with an inline tooltip explaining what albedo is and how changing it shifts $T_{\text{eq}}$.
4. **Epistemic Breakdown (3-Column Grid):**
   - **Column 1 — Known (Green badge):** Radius, orbital period, semi-major axis, host star temperature.
   - **Column 2 — Estimated (Amber badge):** Stellar flux ($S_\oplus$), Equilibrium Temperature ($T_{\text{eq}}$ in K and °C), HZ status, Size Class.
   - **Column 3 — Unknown (Slate badge):** Explicit checklist of unmeasured factors (atmosphere, greenhouse effect, surface water, magnetic field, life).

### 4.4 Planet Detective (`/detective`)

A two-column workspace on desktop (sidebar + main analysis canvas):

- **Left Sidebar (`300px`):**
  - **Curated Star Selector:** Scrollable list of 15–20 Kepler stars with difficulty tags and brief descriptions (hiding whether a star is a confirmed planet or false positive until after analysis, or offering a "Reveal Ground Truth" toggle).
  - **BLS Controls:** Min Period (days), Max Period (days), and a prominent **Run Transit Search** button.
- **Main Analysis Canvas:**
  1. **Verdict Summary Card:** Candidate Period, Transit Depth (ppm), Estimated Radius, SNR, and a **False Positive Checklist** (Low SNR? V-Shaped Dip? Odd/Even Mismatch?) with plain-English explanation.
  2. **Interactive Plotly Charts (3 stacked or tabbed panels):**
     - _Chart 1:_ **Raw vs. Cleaned Light Curve** (toggleable traces so users see how detrending removes stellar wobble).
     - _Chart 2:_ **BLS Periodogram** (Power vs. Period, with the highest peak annotated).
     - _Chart 3:_ **Phase-Folded Transit** (zoomed in on the repeating dip, showing the box-model fit).

---

## 5. Interactive Plotly.js Chart UX Standards

- **Theme Matching:** Transparent plot background (`paper_bgcolor: 'rgba(0,0,0,0)'`), subtle `#243049` gridlines, `#94A3B8` axis labels.
- **Toolbar:** Keep only essential Plotly modebar buttons (`Zoom`, `Pan`, `Reset Axes`, `Download PNG`) to avoid clutter.
- **Hover Tooltips:** Custom formatted hover text with exact units (e.g., `Time: 142.34 days | Flux: 0.9995`).
- **Performance:** All chart arrays are capped at ~2,000 points by Python so zooming and panning stay smooth at 60fps.

---

## 6. Loading, Empty & Error States

- **Skeleton Loaders:** Used on Planet Explorer and Planet Profile while MongoDB queries load.
- **Cold-Start Banner (Crucial for Render Free Tier):** If a Python scientific request takes longer than 3 seconds, display a calm progress banner: _"Waking up the scientific engine and running Box Least Squares analysis... this can take up to 30 seconds on the first run."_
- **Insufficient Data State:** If a planet lacks critical NASA parameters (e.g., missing star temperature), display a clean informational card explaining _which_ measurement is missing rather than showing `NaN` or broken charts.
- **Empty Search State:** _"No planets matched your filters. Try clearing your search or widening the radius range."_

---

## 7. Responsive Layout Rules

- **Desktop (`>= 1024px`):** Full multi-column grids and side-by-side Planet Detective workspace.
- **Tablet / Mobile (`< 1024px`):**
  - Epistemic 3-column grid stacks into 1 column.
  - Planet Detective sidebar collapses into a top dropdown/drawer above the charts.
  - Plotly charts resize fluidly (`useResizeHandler={true}`) with horizontal scroll disabled.
