from __future__ import annotations
import json
import re
import httpx
from typing import Any
from ..config import (
    GEMINI_API_KEY,
    GEMINI_FALLBACK_MODEL,
    GEMINI_PRIMARY_MODEL,
    GEMINI_TERTIARY_MODEL,
    GEMINI_TIMEOUT_S,
)

GEMINI_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"


def _extract_json_obj(raw: str) -> dict[str, Any]:
    cleaned = (raw or "").strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
        cleaned = re.sub(r"\s*```$", "", cleaned)
    return json.loads(cleaned)


async def _call_gemini_json(parts: list[dict[str, Any]], temperature: float = 0.65) -> tuple[dict[str, Any] | None, str]:
    if not GEMINI_API_KEY:
        return None, "core_engine"

    models = [m for m in (GEMINI_PRIMARY_MODEL, GEMINI_FALLBACK_MODEL, GEMINI_TERTIARY_MODEL) if m]
    seen: list[str] = []
    for m in models:
        if m not in seen:
            seen.append(m)

    last_status = "core_engine"
    async with httpx.AsyncClient(timeout=GEMINI_TIMEOUT_S) as client:
        for model in seen:
            body: dict[str, Any] = {
                "contents": [{"parts": parts}],
                "generationConfig": {
                    "temperature": temperature,
                    "responseMimeType": "application/json",
                },
            }
            # Gemini 2.5 Flash requires thinkingBudget=0 for fast deterministic JSON output
            if "2.5" in model:
                body["generationConfig"]["thinkingConfig"] = {"thinkingBudget": 0}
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
                candidates = data.get("candidates") or []
                if not candidates:
                    last_status = "fallback_empty_candidate"
                    continue
                text = candidates[0]["content"]["parts"][0]["text"]
                parsed = _extract_json_obj(text)
                if isinstance(parsed, dict):
                    return parsed, f"gemini:{model}"
                last_status = "fallback_parse_error"
            except httpx.TimeoutException:
                last_status = "fallback_timeout"
                continue
            except Exception:
                last_status = "fallback_parse_error"
                continue

    return None, last_status


async def enrich_with_gemini(
    app_key: str,
    base_profile: dict[str, Any],
    payload: dict[str, Any],
    lang: str = "vi",
) -> tuple[dict[str, Any], str]:
    """
    Calls Google Gemini 2.5 Flash (thinkingBudget=0, 90s timeout) with fallback to
    gemini-3-flash-preview and gemini-flash-latest, passing the REAL addon questions
    and distinguishing 429 vs 503 vs timeout cleanly.
    """
    if not GEMINI_API_KEY:
        return base_profile, "core_engine"

    en = lang == "en"
    lang_name = "natural modern English" if en else "tiếng Việt hiện đại, sắc bén, tự nhiên (không văn mẫu)"

    answers_brief = [str(a.get("t", ""))[:90] for a in (payload.get("answers") or [])[:6] if isinstance(a, dict) and a.get("t")]
    addon_questions = [str(a.get("q", "")) for a in (base_profile.get("addons") or [])]

    context_summary = {
        "title": base_profile["title"],
        "hero": base_profile["hero_num"],
        "metrics": base_profile["metrics"],
        "real_age": payload.get("real_age"),
        "avg_ms": payload.get("avg_ms"),
        "choices": answers_brief,
        "addon_questions": addon_questions,
    }
    prompt = (
        f"You are an insightful behavioral psychologist for the consumer app MIRRA ({app_key}). "
        f"Write strictly in {lang_name}. Keep every sentence concise, punchy, personal, and grounded in the user's real signals below.\n"
        f"User signals: {json.dumps(context_summary, ensure_ascii=False)}\n"
        f"Return STRICT JSON with exactly these keys (no markdown fences):\n"
        f"{{"
        f'"half_free": "2 sharp validating sentences (max 42 words)", '
        f'"cliffhanger": "1 intriguing open-loop sentence hinting at a hidden blindspot without giving it away (max 28 words)", '
        f'"deep_text": "3 insightful sentences revealing the root hidden pattern and exact shift (max 72 words)", '
        f'"do_list": ["concrete action 1", "concrete action 2"], '
        f'"dont_list": ["concrete trap 1", "concrete trap 2"], '
        f'"addon_answers": ["crisp answer directly answering addon_questions[0] (max 50 words)", "crisp answer directly answering addon_questions[1] (max 50 words)"]'
        f"}}"
    )

    parts: list[dict[str, Any]] = [{"text": prompt}]
    photo_b64 = payload.get("photo_base64")
    if app_key == "firstglance" and isinstance(photo_b64, str) and len(photo_b64) < 1_500_000:
        mime = "image/jpeg"
        if photo_b64.startswith("data:image/png"):
            mime = "image/png"
        elif photo_b64.startswith("data:image/webp"):
            mime = "image/webp"
        clean_b64 = photo_b64.split(",", 1)[-1]
        parts.append({"inline_data": {"mime_type": mime, "data": clean_b64}})

    parsed, source = await _call_gemini_json(parts, temperature=0.7)
    if not parsed:
        return base_profile, source

    enriched = dict(base_profile)
    if parsed.get("half_free"):
        enriched["half_free"] = str(parsed["half_free"]).strip()
    if parsed.get("cliffhanger"):
        enriched["cliffhanger"] = str(parsed["cliffhanger"]).strip()
    if parsed.get("deep_text"):
        enriched["deep_text"] = str(parsed["deep_text"]).strip()
    if isinstance(parsed.get("do_list"), list) and len(parsed["do_list"]) >= 2:
        enriched["do_list"] = [str(x).strip() for x in parsed["do_list"][:2] if str(x).strip()]
    if isinstance(parsed.get("dont_list"), list) and len(parsed["dont_list"]) >= 2:
        enriched["dont_list"] = [str(x).strip() for x in parsed["dont_list"][:2] if str(x).strip()]
    if isinstance(parsed.get("addon_answers"), list):
        addons = [dict(a) for a in enriched.get("addons", [])]
        for idx, ans_txt in enumerate(parsed["addon_answers"][: len(addons)]):
            if ans_txt:
                addons[idx]["a"] = str(ans_txt).strip()
        enriched["addons"] = addons

    return enriched, source


async def ask_gemini_followup(
    app_key: str,
    result: dict[str, Any],
    question: str,
    lang: str = "vi",
) -> tuple[str | None, str]:
    """Answers a custom user question grounded in a completed MIRRA assessment."""
    if not GEMINI_API_KEY:
        return None, "core_engine"

    en = lang == "en"
    lang_name = "natural modern English" if en else "tiếng Việt tự nhiên, sắc bén, thực tế (không sáo rỗng)"
    ctx = {
        "app": app_key,
        "title": result.get("title"),
        "hero": result.get("hero_num"),
        "metrics": result.get("metrics"),
        "summary": result.get("half_free"),
        "deep_pattern": result.get("deep_text"),
    }
    prompt = (
        f"You are MIRRA's behavioral coach. Answer the user's follow-up question strictly in {lang_name}. "
        f"Ground your advice in their real profile data below. Give 2-3 crisp sentences + 1 concrete action (max 85 words total).\n"
        f"Profile: {json.dumps(ctx, ensure_ascii=False)}\n"
        f"User question: {question[:220]}\n"
        f'Return STRICT JSON: {{"answer": "..."}}'
    )
    parsed, source = await _call_gemini_json([{"text": prompt}], temperature=0.6)
    if parsed and parsed.get("answer"):
        return str(parsed["answer"]).strip(), source
    return None, source
