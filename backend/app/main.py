import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.utils.data_loader import load_data
from app.routes.dashboard import router as dashboard_router
from app.routes.filters import router as filter_router


app = FastAPI(
    title="Superstore Analytics API",
    description="Backend API for the Superstore Analytics Dashboard",
    version="1.0.0",
)

@app.on_event("startup")
def preload_data():
    print("🚀 Preloading Superstore dataset...")
    load_data()
    print("✅ Superstore dataset loaded into memory")

allowed_origins = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5173"
).split(",")


app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(dashboard_router)
app.include_router(filter_router)


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "message": "Superstore Analytics API is running"
    }