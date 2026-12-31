import datetime
import hashlib
import json
import os
import re
from pathlib import Path

import feedparser
import httpx
from langdetect import DetectorFactory, detect

DetectorFactory.seed = 0

ALLOWED_LANGS = {"zh", "en", "fr"}
MAX_ITEMS_PER_TOPIC = 6

FEEDS = {
    "全球最新发生事件": "https://news.google.com/rss/headlines/section/topic/WORLD?hl=fr&gl=FR&ceid=FR:fr",
    "全球主要国家经济新闻": "https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=fr&gl=FR&ceid=FR:fr",
    "股票类新闻": "https://news.google.com/rss/search?q=CAC40+OR+Nasdaq+OR+stocks+OR+bourse&hl=en&gl=US&ceid=US:en",
    "娱乐综艺节目类新闻": "https://news.google.com/rss/headlines/section/topic/ENTERTAINMENT?hl=fr&gl=FR&ceid=FR:fr",
    "旅游景点类新闻": "https://news.google.com/rss/search?q=tourisme+OR+destination+OR+UNESCO+OR+voyage&hl=fr&gl=FR&ceid=FR:fr",
    "电影电视剧类": "https://news.google.com/rss/search?q=cinéma+OR+série+OR+Netflix+OR+Dune&hl=fr&gl=FR&ceid=FR:fr",
    "歌曲类": "https://news.google.com/rss/search?q=Billboard+OR+Spotify+OR+charts+OR+album+music&hl=en&gl=US&ceid=US:en",
    "体育类": "https://news.google.com/rss/headlines/section/topic/SPORTS?hl=fr&gl=FR&ceid=FR:fr",
    "有趣&搞笑类": "https://news.google.com/rss/search?q=insolite+OR+humour+OR+viral&hl=fr&gl=FR&ceid=FR:fr",
    "Alpes-Maritimes": "https://news.google.com/rss/search?q=Alpes-Maritimes+OR+Nice+OR+Cannes+OR+Antibes&hl=fr&gl=FR&ceid=FR:fr",
    "欧洲主要城市新闻": "https://news.google.com/rss/search?q=Paris+OR+London+OR+Berlin+OR+Madrid+OR+Rome+news&hl=en&gl=GB&ceid=GB:en",
}

LLM_API_KEY = os.getenv("LLM_API_KEY", "").strip()
LLM_BASE_URL = os.getenv("LLM_BASE_URL", "https://api.openai.com/v1").rstrip("/")
LLM_MODEL = os.getenv("LLM_MODEL", "gpt-4o-mini").strip()


def clean_html(text: str) -> str:
    return re.sub(r"<[^>]+>", " ", text or "").replace("&nbsp;", " ").strip()


def detect_lang_code(text: str) -> str:
    try:
        code = detect(text[:300])
        if code.startswith("zh"):
            return "zh"
        if code in ("en", "fr"):
            return code
        return code
    except Exception:
        return "fr"


def llm_summarize_and_translate(title: str, raw_summary: str, lang: str) -> dict:
    need_fr = lang not in ALLOWED_LANGS
    fallback = {
        "title": title,
        "summary": raw_summary[:220] if raw_summary else title,
        "translated_to_fr": False,
    }
    if not LLM_API_KEY:
        return fallback

    instruction = (
        "You are a news editor. Extract 1 core takeaway (<= 60 Chinese chars or concise equivalent). "
        + (
            "Because the source is not Chinese, English, or French, translate BOTH title and summary into French. "
            if need_fr
            else f"Keep the original language ({lang}) for title and summary; do not translate into another language. "
        )
        + 'Return ONLY JSON: {"title": "...", "summary": "..."}'
    )

    try:
        resp = httpx.post(
            f"{LLM_BASE_URL}/chat/completions",
            headers={"Authorization": f"Bearer {LLM_API_KEY}"},
            json={
                "model": LLM_MODEL,
                "temperature": 0.2,
                "messages": [
                    {"role": "system", "content": instruction},
                    {"role": "user", "content": f"Title: {title}\nSummary: {raw_summary[:600]}"},
                ],
                "response_format": {"type": "json_object"},
            },
            timeout=25.0,
        )
        resp.raise_for_status()
        content = resp.json()["choices"][0]["message"]["content"]
        parsed = json.loads(content)
        return {
            "title": parsed.get("title") or title,
            "summary": parsed.get("summary") or fallback["summary"],
            "translated_to_fr": need_fr,
        }
    except Exception:
        return fallback


def main():
    seen = set()
    items = []
    today = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d")

    for category, url in FEEDS.items():
        feed = feedparser.parse(url)
        count = 0
        for entry in feed.entries:
            if count >= MAX_ITEMS_PER_TOPIC:
                break
            link = entry.get("link", "").strip()
            raw_title = clean_html(entry.get("title", ""))
            if not link or not raw_title:
                continue

            uid = hashlib.md5(f"{raw_title}|{link}".encode("utf-8")).hexdigest()[:12]
            if uid in seen:
                continue
            seen.add(uid)

            raw_summary = clean_html(entry.get("summary", ""))
            source_name = ""
            if isinstance(entry.get("source"), dict):
                source_name = entry["source"].get("title", "")
            elif " - " in raw_title:
                parts = raw_title.rsplit(" - ", 1)
                raw_title, source_name = parts[0], parts[1]

            lang = detect_lang_code(f"{raw_title} {raw_summary}")
            processed = llm_summarize_and_translate(raw_title, raw_summary, lang)

            items.append(
                {
                    "id": uid,
                    "category": category,
                    "title": processed["title"],
                    "summary": processed["summary"],
                    "source_name": source_name or "Google Actualités",
                    "source_url": link,
                    "original_lang": lang,
                    "translated_to_fr": processed["translated_to_fr"],
                    "date": today,
                }
            )
            count += 1

    out_path = Path("docs/data/latest.json")
    out_path.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "updated_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "total": len(items),
        "categories": list(FEEDS.keys()),
        "items": items,
    }
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Saved {len(items)} items to {out_path}")


if __name__ == "__main__":
    main()
