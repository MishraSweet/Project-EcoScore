# EcoScore — Week 5 (Sustainability Scoring Engine & Product Comparison)

## Project Overview
EcoScore estimates product sustainability using verified **AGRIBALYSE 3.1** data (`https://ademe.fr`, accessed 30 November 2026). Week 5 implements the approved Python scoring engine, validates outputs against the Week 2 spreadsheet, and adds a two-product comparison page with a Chart.js bar chart.

*Disclaimer: EcoScore is an estimate based on documented data and methodology, not an official environmental certification.*

## Scoring Methodology
- **Indicators (lower is better):**
  - Water Use (`m3/kg`) — 40% weight (0 to 20 m3/kg)
  - Energy Use (`MJ/kg`) — 40% weight (0 to 55.55 MJ/kg)
  - Waste Generated (`g/kg`) — 20% weight (0 to 50 g/kg)
- **Missing Data Rule:** Missing values stay `NULL` (`None`) and are never replaced with `0`. When only Waste Generated is missing, Water Use (50%) and Energy Use (50%) are re-weighted. If Water Use or Energy Use is missing, the product cannot be scored.
- **Grade Bands:** A (80–100), B (60–79.99), C (40–59.99), D (20–39.99), E (0–19.99).

## Folder Structure
- `scoring_plan.md` — Approved methodology and expected test cases
- `backend/` — Flask API (`/api/products/`, `/api/products/<id>/`, `/api/products/<id>/score/`), `scoring.py`, `test_scoring.py`, Flask-Admin (`/admin`), and SQLite database
- `frontend/` — React + Vite app with `Home`, `ProductCatalogue`, `ProductDetails`, and `CompareProducts` (with Chart.js normalised 0–100 bar chart)
- `evidence/` — Screenshots of Day 3 score output, Day 4 validation/missing-data tests, Day 5 compare page, and Day 6 Chart.js chart

## How to Run
1. **Backend (`backend/`):** Run `python app.py` (API on `http://127.0.0.1:5000`, Admin on `http://127.0.0`).
2. **Validation tests (`backend/`):** Run `python test_scoring.py`.
3. **Frontend (`frontend/`):** Run `npm install` then `npm run dev`, and open the local URL shown in the terminal.
4.