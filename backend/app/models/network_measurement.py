from sqlalchemy import Column, Integer, String, Float, DateTime, func

from app.database.connection import Base


class NetworkMeasurement(Base):
    __tablename__ = "network_measurements"

    id = Column(Integer, primary_key=True, index=True)
    interface = Column(String(100), nullable=False)
    upload_mbps = Column(Float, nullable=False)
    download_mbps = Column(Float, nullable=False)
    recorded_at = Column(
        DateTime,
        server_default=func.now(),
        nullable=False
    )