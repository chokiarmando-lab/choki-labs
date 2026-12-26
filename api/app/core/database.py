# import library
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.core.config import settings

# penghubung utama ke postgreSQL
engine = create_engine(
    settings.DATABASE_URL,
    # membantu memeriksa koneksi sebelum koneksi dari pool digunakan
    pool_pre_ping=True,
)

# membuat session untuk berinteraksi dengan database
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)