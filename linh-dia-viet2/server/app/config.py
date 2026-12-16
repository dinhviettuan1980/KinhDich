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
    database_url: str = "sqlite:///./data/daomau.db"
    data_dir: Path = Path("./data")
    app_prefix: str = "/le-chua/v2"
    public_base_url: str = "http://localhost:8000"
    session_https_only: bool = False
    default_timezone: str = "Asia/Ho_Chi_Minh"
    home_url: str = ""
    home_label: str = "Kinh Dịch"

    admin_email: str = "admin@example.com"
    admin_password: str = "admin123"
    # Nút "Dùng thử nhanh" ở trang đăng nhập: vào thẳng các tài khoản demo (khách lễ, thủ nhang, điều phối viên, quản trị).
    demo_login: bool = True
    # Lời tâm nguyện riêng tư tự xóa sau N ngày kể từ khi yêu cầu kết thúc (hoàn tất / từ chối / hủy).
    private_retention_days: int = 30
    max_upload_bytes: int = 8 * 1024 * 1024

    @property
    def prefix(self) -> str:
        p = self.app_prefix.strip().rstrip("/")
        return p if not p or p.startswith("/") else "/" + p

    @property
    def is_sqlite(self) -> bool:
        return self.database_url.startswith("sqlite")


@lru_cache
def get_settings() -> Settings:
    return Settings()
