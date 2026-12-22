
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from app.services.network_monitor import get_network_stats
from app.services.bandwidth_monitor import get_bandwidth_usage
from app.database.connection import get_db
from app.models.network_measurement import NetworkMeasurement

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
def network_bandwidth(db: Session = Depends(get_db)):
    bandwidth_data = get_bandwidth_usage()

    for interface_data in bandwidth_data["interfaces"]:
        measurement = NetworkMeasurement(
            interface=interface_data["interface"],
            upload_mbps=interface_data["upload_mbps"],
            download_mbps=interface_data["download_mbps"],
        )
        db.add(measurement)

    db.commit()

    return bandwidth_data
