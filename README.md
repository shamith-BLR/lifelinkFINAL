# LifeLink - Blood Donor Finder (React + Vite + Leaflet/OpenStreetMap)

## Run it
```bash
npm install
npm run dev          # http://localhost:5173
```

Optional backend:
```bash
cd backend
python -m venv .venv && .venv\Scripts\activate      # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## Structure
- `src/pages` - one file per screen (Home, FindDonors, RequestBlood, RequestStatus, DonorRegister, BloodBanks, Moderator)
- `src/components/MapView.jsx` - the OpenStreetMap module
- `src/lib/matching.js` - group / radius / availability / freshness logic
- `src/lib/store.jsx` - in-browser data store (swap for API calls later)
- `src/data` - sample donors, blood banks, areas (SAMPLE DATA ONLY)
- `backend` - optional FastAPI service

All donor data is fictional. Matching is not medical clearance.
