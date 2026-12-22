from fastapi import FastAPI

app = FastAPI(
    title="NetPredict X API",
    description="Backend services for predictive network intelligence and adaptive QoS optimization.",
    version="1.0.0",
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