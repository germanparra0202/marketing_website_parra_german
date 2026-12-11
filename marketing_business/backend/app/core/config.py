import os
from pathlib import Path
from typing import List

from dotenv import load_dotenv


BASE_DIR = Path(__file__).resolve().parent.parent.parent
load_dotenv(BASE_DIR / ".env")


def _default_database_path() -> Path:
    if os.getenv("DATABASE_PATH"):
        return Path(os.environ["DATABASE_PATH"])
    # Vercel serverless functions have a read-only deployment filesystem; only /tmp is writable.
    if os.getenv("VERCEL"):
        return Path("/tmp/parra_digital_inquiries.db")
    return BASE_DIR / "data" / "inquiries.db"


def _build_cors_origins() -> List[str]:
    raw = os.getenv(
        "BACKEND_CORS_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173,http://localhost:3000,http://127.0.0.1:3000",
    )
    origins = [origin.strip() for origin in raw.split(",") if origin.strip()]
    vercel_url = os.getenv("VERCEL_URL", "").strip()
    if vercel_url:
        normalized = (
            vercel_url if vercel_url.startswith("http") else f"https://{vercel_url}"
        )
        if normalized not in origins:
            origins.append(normalized)
    return origins


class Settings:
    PROJECT_NAME: str = "Parra Digital API"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api"

    BACKEND_CORS_ORIGINS: List[str] = _build_cors_origins()
    DATABASE_PATH: Path = _default_database_path()

    # Optional SMTP settings for sending inquiry notifications
    SMTP_HOST: str = os.getenv("SMTP_HOST", "smtp.gmail.com")
    SMTP_PORT: int = int(os.getenv("SMTP_PORT", "587"))
    SMTP_USER: str = os.getenv("SMTP_USER", "")
    SMTP_PASSWORD: str = os.getenv("SMTP_PASSWORD", "")
    CONTACT_RECEIVER_EMAIL: str = os.getenv(
        "CONTACT_RECEIVER_EMAIL", "germanparra321@gmail.com"
    )


settings = Settings()
