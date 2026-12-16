from __future__ import annotations
import json
import httpx
from typing import Any
from ..config import GEMINI_API_KEY, GEMINI_PRIMARY_MODEL, GEMINI_FALLBACK_MODEL

GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"


async def enrich_with_gemini(
    app_key: str,
    base_profile: dict[str, Any],
    payload: dict[str, Any],
    lang: str = "vi",
) -> tuple[dict[str, Any], str]:
    """
    Calls Google Gemini 2.5 Flash (thinkingBudget=0) with automatic fallback to
    gemini-3-flash-preview, cleanly distinguishing 429 vs 503 and falling back
    to the deterministic psychology engine when GEMINI_API_KEY is unset.
    """
    if not GEMINI_API_KEY:
        return base_profile, "core_engine"

    en = lang == "en"
    lang_name = "natural modern English" if en else "tiếng Việt hiện đại, sắc bén, tự nhiên (tuyệt đối không văn mẫu)"

    # Provide summarized real signals to Gemini without leaking raw images in text prompt
    answers_brief = [str(a.get("t", ""))[:80] for a in (payload.get("answers") or [])[:6] if isinstance(a, dict) and a.get("t")]
    context_summary = {
        "title": base_profile["title"],
        "hero": base_profile["hero_num"],
        "metrics": base_profile["metrics"],
        "real_age": payload.get("real_age"),
        "avg_ms": payload.get("avg_ms"),
        "choices": answers_brief,
    }
    prompt = (
        f"You are an insightful behavioral psychologist for the consumer app MIRRA ({app_key}). "
        f"Write strictly in {lang_name}. Keep every sentence concise, punchy, personal, and grounded in the user's real signals below.\n"
        f"User signals: {json.dumps(context_summary, ensure_ascii=False)}\n"
        f"Return STRICT JSON with exactly these keys (no markdown fences):\n"
        f"{{"
        f'"half_free": "2 sharp validating sentences (max 40 words)", '
        f'"cliffhanger": "1 intriguing open-loop sentence hinting at a hidden blindspot without giving it away (max 28 words)", '
        f'"deep_text": "3 insightful sentences revealing the root hidden pattern and exact shift (max 70 words)", '
        f'"do_list": ["concrete action 1", "concrete action 2"], '
        f'"dont_list": ["concrete trap 1", "concrete trap 2"], '
        f'"addon_answers": ["crisp answer to question 1 (max 48 words)", "crisp answer to question 2 (max 48 words)"]'
        f"}}"
    )

    parts: list[dict[str, Any]] = [{"text": prompt}]
    photo_b64 = payload.get("photo_base64")
    if app_key == "firstglance" and isinstance(photo_b64, str) and len(photo_b64) < 1_500_000:
        clean_b64 = photo_b64.split(",", 1)[-1]
        parts.append({"inline_data": {"mime_type": "image/jpeg", "data": clean_b64}})

    body: dict[str, Any] = {
        "contents": [{"parts": parts}],
        "generationConfig": {
            "temperature": 0.7,
            "responseMimeType": "application/json",
            "thinkingConfig": {"thinkingBudget": 0},
        },
    }

    models = [GEMINI_PRIMARY_MODEL, GEMINI_FALLBACK_MODEL]
    last_status = "core_engine"

    async with httpx.AsyncClient(timeout=45.0) as client:
        for model in models:
            if not model:
                continue
            try:
                resp = await client.post(
                    GEMINI_ENDPOINT.format(model=model),
                    params={"key": GEMINI_API_KEY},
                    json=body,
                )
                if resp.status_code == 429:
                    last_status = "fallback_rate_limit_429"
                    continue
                if resp.status_code == 503:
                    last_status = "fallback_overloaded_503"
                    continue
                if resp.status_code != 200:
                    last_status = f"fallback_http_{resp.status_code}"
                    continue

                data = resp.json()
                text = data["candidates"][0]["content"]["parts"][0]["text"]
                parsed = json.loads(text)

                enriched = dict(base_profile)
                if parsed.get("half_free"):
                    enriched["half_free"] = str(parsed["half_free"]).strip()
                if parsed.get("cliffhanger"):
                    enriched["cliffhanger"] = str(parsed["cliffhanger"]).strip()
                if parsed.get("deep_text"):
                    enriched["deep_text"] = str(parsed["deep_text"]).strip()
                if isinstance(parsed.get("do_list"), list) and len(parsed["do_list"]) >= 2:
                    enriched["do_list"] = [str(x).strip() for x in parsed["do_list"][:2]]
                if isinstance(parsed.get("dont_list"), list) and len(parsed["dont_list"]) >= 2:
                    enriched["dont_list"] = [str(x).strip() for x in parsed["dont_list"][:2]]
                if isinstance(parsed.get("addon_answers"), list):
                    addons = [dict(a) for a in enriched.get("addons", [])]
                    for idx, ans_txt in enumerate(parsed["addon_answers"][: len(addons)]):
                        if ans_txt:
                            addons[idx]["a"] = str(ans_txt).strip()
                    enriched["addons"] = addons

                return enriched, f"gemini:{model}"
            except Exception:
                last_status = "fallback_parse_error"
                continue

    return base_profile, last_status
