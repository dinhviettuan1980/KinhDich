import os
from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

BASE_DIR = Path(__file__).resolve().parent


def _env_files() -> tuple[str, ...] | None:
    raw = os.environ.get("APP_ENV_FILE", ".env,../.env")
    files = tuple(f for f in raw.split(",") if f.strip())
    return files or None


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=_env_files(), extra="ignore")

    env: str = "dev"
    secret_key: str = "dev-secret-change-me"
    database_url: str = "sqlite:///./data/tvv.db"
    app_prefix: str = "/le-chua/v3"
    session_https_only: bool = False
    default_timezone: str = "Asia/Ho_Chi_Minh"
    # API_Documentation.md: danh sách origin cho CORS, phân cách bằng dấu phẩy
    cors_origins: str = "http://localhost:8080,http://127.0.0.1:8080"
    jwt_minutes: int = 12 * 60

    admin_username: str = "admin"
    admin_password: str = "admin123"
    demo_login: bool = True
    # Nội dung tâm nguyện tự xóa sau N ngày kể từ khi yêu cầu kết thúc
    private_retention_days: int = 30

    @property
    def prefix(self) -> str:
        p = self.app_prefix.strip().rstrip("/")
        return p if not p or p.startswith("/") else "/" + p


@lru_cache
def get_settings() -> Settings:
    return Settings()
