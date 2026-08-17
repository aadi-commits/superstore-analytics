import logging
import os
import time
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

from app.routes.dashboard import router as dashboard_router
from app.routes.filters import router as filter_router
from app.services.analytics_cache import warm_minimal_cache
from app.utils.data_loader import initialize_data

logger = logging.getLogger(__name__)
logging.basicConfig(level=os.getenv("LOG_LEVEL", "INFO"))
PERF_LOGGING = os.getenv("PERF_LOGGING", "false").lower() in {"1", "true", "yes"}


@asynccontextmanager
async def lifespan(_: FastAPI):
    startup_started = time.perf_counter()
    initialize_data()
    warm_minimal_cache()
    startup_ms = (time.perf_counter() - startup_started) * 1000
    logger.info("Application startup ready startup_ms=%.1f", startup_ms)
    yield


app = FastAPI(
    title="Superstore Analytics API",
    description="Backend API for the Superstore Analytics Dashboard",
    version="1.1.0",
    lifespan=lifespan,
)

allowed_origins = [origin.strip() for origin in os.getenv("ALLOWED_ORIGINS", "http://localhost:5173").split(",") if origin.strip()]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["GET", "OPTIONS"],
    allow_headers=["*"],
)


@app.middleware("http")
async def request_timing(request: Request, call_next):
    started = time.perf_counter()
    response = await call_next(request)
    elapsed_ms = (time.perf_counter() - started) * 1000
    if PERF_LOGGING:
        logger.info(
            "request method=%s path=%s status=%s total_ms=%.1f",
            request.method,
            request.url.path,
            response.status_code,
            elapsed_ms,
        )
    response.headers["X-Process-Time-Ms"] = f"{elapsed_ms:.1f}"
    return response


app.include_router(dashboard_router)
app.include_router(filter_router)


@app.get("/api/health")
def health_check():
    return {"status": "ok", "message": "Superstore Analytics API is running"}
