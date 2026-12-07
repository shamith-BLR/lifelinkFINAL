"""Optional LifeLink API (FastAPI). Run: uvicorn main:app --reload --port 8000
The frontend works without it; connect it later by replacing store.jsx calls with fetch('/api/...').
"""
from math import radians, sin, cos, asin, sqrt
from datetime import datetime, timezone
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="LifeLink API")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:5173"], allow_methods=["*"], allow_headers=["*"])

COMPAT = {
    "A+": ["A+", "A-", "O+", "O-"], "A-": ["A-", "O-"],
    "B+": ["B+", "B-", "O+", "O-"], "B-": ["B-", "O-"],
    "AB+": ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
    "AB-": ["A-", "B-", "AB-", "O-"], "O+": ["O+", "O-"], "O-": ["O-"],
}

# In-memory demo storage. Swap for SQLite/PostgreSQL (SQLAlchemy) next.
DONORS = [
    {"id": "d1", "name": "Aarav K.", "group": "O+", "lat": 12.929, "lng": 77.517, "available": True, "consent": True},
    {"id": "d2", "name": "Meera S.", "group": "A+", "lat": 12.912, "lng": 77.487, "available": True, "consent": True},
]
REQUESTS: list[dict] = []


class RequestIn(BaseModel):
    group: str
    hospital: str = Field(min_length=3)
    area: str
    units: int = Field(ge=1, le=10)
    urgency: str
    contact_phone: str = Field(pattern=r"^\d{10}$")


def haversine(a1, o1, a2, o2):
    r = 6371
    dlat, dlng = radians(a2 - a1), radians(o2 - o1)
    x = sin(dlat / 2) ** 2 + cos(radians(a1)) * cos(radians(a2)) * sin(dlng / 2) ** 2
    return 2 * r * asin(sqrt(x))


@app.get("/api/health")
def health():
    return {"ok": True}


@app.get("/api/match")
def match(group: str, lat: float, lng: float, radius_km: float = 10, available_only: bool = True):
    allowed = COMPAT.get(group, [group])
    out = []
    for d in DONORS:
        if not d["consent"] or d["group"] not in allowed or (available_only and not d["available"]):
            continue
        km = haversine(lat, lng, d["lat"], d["lng"])
        if km <= radius_km:
            out.append({"id": d["id"], "name": d["name"], "group": d["group"], "distance_km": round(km * 2) / 2})
    return sorted(out, key=lambda x: x["distance_km"])


@app.post("/api/requests")
def create_request(r: RequestIn):
    rec = {**r.model_dump(), "id": f"r{len(REQUESTS)+1}", "status": "Open", "created_at": datetime.now(timezone.utc).isoformat()}
    REQUESTS.append(rec)
    return rec
