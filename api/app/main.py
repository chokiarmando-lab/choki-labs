from fastapi import FastAPI
from app.core.config import settings
from sqlalchemy import text
from fastapi import Depends
from sqlalchemy.orm import Session  

from app.core.dependencies import get_db
from app.modules.portfolio.router import router as portfolio_router

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="Personal portfolio and experimentation platform for data science, machine learning, and financial analysis.",
)

app.include_router(
    portfolio_router,
    prefix=settings.API_PREFIX,
)

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": settings.APP_NAME,
        "version": settings.APP_VERSION,
    }

@app.get("/health/db")
def database_health_check(db: Session = Depends(get_db)):
    try:
        db.execute(text("SELECT 1"))
        return {"status": "healthy",
                "database": "choki_labs",
                "version": settings.APP_VERSION}
    except Exception as e:
        return {"status": "unhealthy", "error": str(e)}
