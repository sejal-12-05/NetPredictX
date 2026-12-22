from sqlalchemy.orm import Session

from app.models.network_measurement import NetworkMeasurement


def get_bandwidth_history(db: Session, limit: int = 100):
    measurements = (
        db.query(NetworkMeasurement)
        .order_by(NetworkMeasurement.recorded_at.desc())
        .limit(limit)
        .all()
    )

    return [
        {
            "id": measurement.id,
            "interface": measurement.interface,
            "upload_mbps": measurement.upload_mbps,
            "download_mbps": measurement.download_mbps,
            "recorded_at": measurement.recorded_at,
        }
        for measurement in reversed(measurements)
    ]