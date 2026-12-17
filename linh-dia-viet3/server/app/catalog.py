"""Bản dịch giao diện + nội dung (khóa = câu tiếng Việt). Sinh từ các tệp catalog_*.py."""
from .catalog_content import CONTENT, KEYWORDS
from .catalog_ui import UI

CATALOG: dict[str, dict[str, str]] = {**UI, **CONTENT}
