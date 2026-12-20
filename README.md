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


## Deploy to GitHub Pages

This project is configured for GitHub Pages using GitHub Actions. It uses relative Vite asset paths and hash-based routing, so page navigation and refreshes work on a repository URL such as `https://USERNAME.github.io/REPOSITORY/` as well as a custom domain.

1. Push the project files to the repository's `main` or `master` branch.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Open the **Actions** tab and wait for **Deploy LifeLink to GitHub Pages** to finish.
5. Open the Pages URL shown in the workflow.

Do not use the old **Deploy from a branch** option with the Vite source folder. GitHub Pages must publish the generated `dist` folder through the included workflow.
