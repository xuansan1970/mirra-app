from __future__ import annotations
import os
from datetime import timezone, timedelta
from pathlib import Path
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parent.parent
load_dotenv(ROOT_DIR / ".env")

VN_TZ = timezone(timedelta(hours=7))

APP_BASE_URL = os.getenv("APP_BASE_URL", "http://localhost:8000").rstrip("/")
FREE_QUOTA = max(1, int(os.getenv("FREE_QUOTA", "2")))

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
GEMINI_PRIMARY_MODEL = os.getenv("GEMINI_PRIMARY_MODEL", "gemini-2.5-flash").strip()
GEMINI_FALLBACK_MODEL = os.getenv("GEMINI_FALLBACK_MODEL", "gemini-3-flash-preview").strip()
GEMINI_TERTIARY_MODEL = os.getenv("GEMINI_TERTIARY_MODEL", "gemini-flash-latest").strip()
GEMINI_TIMEOUT_S = max(45.0, float(os.getenv("GEMINI_TIMEOUT_S", "90")))

STRIPE_SECRET_KEY = os.getenv("STRIPE_SECRET_KEY", "").strip()
STRIPE_WEBHOOK_SECRET = os.getenv("STRIPE_WEBHOOK_SECRET", "").strip()

PAYOS_CLIENT_ID = os.getenv("PAYOS_CLIENT_ID", "").strip()
PAYOS_API_KEY = os.getenv("PAYOS_API_KEY", "").strip()
PAYOS_CHECKSUM_KEY = os.getenv("PAYOS_CHECKSUM_KEY", "").strip()

_raw_sandbox = os.getenv("ALLOW_SANDBOX_CONFIRM")
if _raw_sandbox is not None and _raw_sandbox.strip() != "":
    ALLOW_SANDBOX_CONFIRM = _raw_sandbox.strip() == "1"
else:
    ALLOW_SANDBOX_CONFIRM = not (
        bool(STRIPE_SECRET_KEY) or bool(PAYOS_CLIENT_ID and PAYOS_API_KEY and PAYOS_CHECKSUM_KEY)
    )

_default_cors = [
    APP_BASE_URL,
    "http://127.0.0.1:8000",
    "http://localhost:8000",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
_raw_cors = os.getenv("CORS_ORIGINS", "").strip()
_parsed_cors = [o.strip().rstrip("/") for o in _raw_cors.split(",") if o.strip()] if _raw_cors else []
CORS_ORIGINS: list[str] = []
for _origin in [*_parsed_cors, *_default_cors]:
    _clean_origin = _origin.rstrip("/")
    if _clean_origin and _clean_origin not in CORS_ORIGINS:
        CORS_ORIGINS.append(_clean_origin)

DB_PATH = Path(os.getenv("DATABASE_PATH", str(ROOT_DIR / "data" / "mirra.db")))

VALID_APPS = ("polarity", "mindmirror", "firstglance", "mindage")

# Integer pricing only (VND integer & USD cents integer — zero float drift)
PRICING = {
    "polarity_main": {
        "vnd": 49000,
        "usd_cents": 199,
        "app_key": "polarity",
        "label_vi": "Polarity — Mở 50% bản chất ẩn",
        "label_en": "Polarity — Deep Shadow Report",
    },
    "mindmirror_main": {
        "vnd": 69000,
        "usd_cents": 299,
        "app_key": "mindmirror",
        "label_vi": "MindMirror — Mắt xích thiên tài còn thiếu",
        "label_en": "MindMirror — Missing Genius Lever",
    },
    "firstglance_main": {
        "vnd": 49000,
        "usd_cents": 199,
        "app_key": "firstglance",
        "label_vi": "FirstGlance — Tín hiệu 0,3 giây & chỉnh sáng",
        "label_en": "FirstGlance — Subconscious Signals",
    },
    "mindage_main": {
        "vnd": 69000,
        "usd_cents": 299,
        "app_key": "mindage",
        "label_vi": "MindAge — Điểm mù tình cảm & tài chính",
        "label_en": "MindAge — Love & Money Blindspot",
    },
    "addon_question": {
        "vnd": 25000,
        "usd_cents": 99,
        "app_key": None,
        "label_vi": "Mở câu hỏi đào sâu chuyên biệt",
        "label_en": "Deep Curiosity Follow-Up",
    },
    "pair_deep": {
        "vnd": 29000,
        "usd_cents": 149,
        "app_key": None,
        "label_vi": "Hợp Đôi — Chủ đề dễ va chạm & luật hạ nhiệt",
        "label_en": "Match — Hidden Conflict Radar",
    },
    "pro_unlimited": {
        "vnd": 119000,
        "usd_cents": 499,
        "app_key": None,
        "label_vi": "MIRRA Pro — Trọn 4 ứng dụng & không giới hạn",
        "label_en": "MIRRA Pro — All 4 Apps Unlimited",
    },
}


def capabilities() -> dict:
    return {
        "ai_mode": "gemini_live" if bool(GEMINI_API_KEY) else "core_engine",
        "ai_model": GEMINI_PRIMARY_MODEL if GEMINI_API_KEY else "mirra-psych-v3",
        "stripe_live": bool(STRIPE_SECRET_KEY),
        "payos_live": bool(PAYOS_CLIENT_ID and PAYOS_API_KEY and PAYOS_CHECKSUM_KEY),
        "free_quota": FREE_QUOTA,
        "version": "3.0.0",
    }
