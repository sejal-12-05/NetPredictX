
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.services.network_monitor import get_network_stats
from app.services.bandwidth_monitor import get_bandwidth_usage
app = FastAPI(
    title="NetPredict X API",
    description="Backend services for predictive network intelligence and adaptive QoS optimization.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def read_root():
    return {
        "message": "Welcome to NetPredict X API",
        "status": "running",
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "NetPredict X API",
    }


@app.get("/network/stats")
def network_stats():
    return get_network_stats()

@app.get("/network/bandwidth")
def network_bandwidth():
    return get_bandwidth_usage()
