# EcoScore — Week 4 (Product Catalogue & Admin Module)

## Project Overview
EcoScore is a product sustainability rating platform built using verified environmental impact data from **AGRIBALYSE 3.1** (`https://agribalyse.ademe.fr/`, accessed 30 November 2026). In Week 4, the React + Vite frontend is connected to the Python Flask + SQLite backend, and a Flask-Admin interface is configured to manage product records.

## Tech Stack
- **Backend:** Python, Flask, Flask-SQLAlchemy, Flask-CORS, Flask-Admin
- **Database:** SQLite (`backend/instance/ecoscore.db`)
- **Frontend:** React + Vite (JavaScript)

## Folder Structure
- `backend/` — Flask API server, SQLAlchemy models (`Product`, `Indicator`, `DataSource`, `ProductIndicatorValue`), Flask-Admin panel, and SQLite database
- `frontend/` — React + Vite application (`components/`, `pages/`, `styles/`)
- `evidence/` — Screenshots of React UI, API connection, Flask-Admin edits, and responsive screen testing

## How to Run the Backend (Flask + Admin)
1. Open terminal in `backend/`
2. Activate virtual environment: `venv\Scripts\activate`
3. Install dependencies: `pip install -r requirements.txt`
4. Start server: `python app.py`
   - API runs at: `http://127.0.0`
   - Admin panel runs at: `http://127.0.0`

## How to Run the Frontend (React + Vite)
1. Open a new terminal in `frontend/`
2. Install packages: `npm install`
3. Start development server: `npm run dev`
   - Open the local URL shown in terminal (e.g., `http://localhost:5173` or `http://localhost:5174`)

## Completed Week 4 Features
- **Home Page:** EcoScore introduction, indicator overview, and Browse Products navigation
- **Product Catalogue:** Live product list fetched from `GET /api/products/` with loading/error states
- **Product Details:** Displays raw indicator values (`m3/kg`, `MJ/kg`, `g/kg`), AGRIBALYSE 3.1 source details, and clear `MISSING` labels for unavailable data
- **Admin Module:** View, add, and edit product records via Flask-Admin (`/admin`) with live updates reflected in the React frontend
-