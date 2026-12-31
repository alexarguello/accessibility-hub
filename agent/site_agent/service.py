"""The web side of the agent: checks a chat request, runs the agent, returns JSON.

Pure functions and a small class, so it can be tested without a server. The Vercel handler in
api/chat.py only moves bytes in and out.
"""
from __future__ import annotations

import json
import time
from typing import Callable

from .grounding import check_links
from .model_client import ModelError

MAX_BODY_BYTES = 16_000
MAX_MESSAGE_CHARS = 1000
MAX_HISTORY_MESSAGES = 6
MAX_HISTORY_CHARS = 4000


class RateLimiter:
    """Allow `limit` requests per key in a sliding window.

    State lives in one server instance. Serverless platforms run several instances, so this is a
    brake, not a wall; the spend limit on the model key is the real cap.
    """

    def __init__(self, limit: int = 10, window_seconds: float = 600,
                 clock: Callable[[], float] = time.monotonic):
        self._limit = limit
        self._window = window_seconds
        self._clock = clock
        self._hits: dict[str, list[float]] = {}

    def allow(self, key: str) -> bool:
        now = self._clock()
        hits = [t for t in self._hits.get(key, []) if now - t < self._window]
        if len(hits) >= self._limit:
            self._hits[key] = hits
            return False
        hits.append(now)
        self._hits[key] = hits
        # Do not let the table grow without end.
        if len(self._hits) > 5000:
            self._hits = {k: v for k, v in self._hits.items() if v and now - v[-1] < self._window}
        return True


def _clean_history(raw) -> list[dict] | None:
    """Keep only plain user and assistant text the browser sent back. None means invalid."""
    if raw is None:
        return []
    if not isinstance(raw, list):
        return None
    cleaned = []
    for item in raw[-MAX_HISTORY_MESSAGES:]:
        if not isinstance(item, dict) or item.get("role") not in ("user", "assistant"):
            return None
        content = item.get("content")
        if not isinstance(content, str):
            return None
        cleaned.append({"role": item["role"], "content": content[:MAX_HISTORY_CHARS]})
    return cleaned


class ChatService:
    def __init__(self, config: dict, get_index: Callable, make_agent: Callable,
                 rate_limiter: RateLimiter | None = None):
        """
        get_index():            returns the SiteIndex
        make_agent(index):      returns an object with run(message, history) -> AgentResult
        """
        self._config = config
        self._get_index = get_index
        self._make_agent = make_agent
        self._limiter = rate_limiter or RateLimiter()
        self._allowed = {o.rstrip("/").lower() for o in config.get("allowedOrigins", [])}

    def allowed_origin(self, origin: str | None) -> str | None:
        """The origin to put in the CORS header, or None when the caller is not the site."""
        if origin and origin.rstrip("/").lower() in self._allowed:
            return origin
        return None

    def handle(self, body: bytes, origin: str | None, client_key: str) -> tuple[int, dict]:
        """Returns (http status, json body). Never raises."""
        if self.allowed_origin(origin) is None:
            return 403, {"error": "This address cannot use the guide."}
        if len(body) > MAX_BODY_BYTES:
            return 413, {"error": "The request is too large."}
        try:
            data = json.loads(body.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            return 400, {"error": "The request was not valid JSON."}
        message = data.get("message") if isinstance(data, dict) else None
        if not isinstance(message, str) or not message.strip():
            return 400, {"error": "Write a question first."}
        if len(message) > MAX_MESSAGE_CHARS:
            return 400, {"error": f"Keep the question under {MAX_MESSAGE_CHARS} characters."}
        history = _clean_history(data.get("history"))
        if history is None:
            return 400, {"error": "The conversation history was not valid."}
        if not self._limiter.allow(client_key):
            return 429, {"error": "You have asked many questions in a short time. Please wait a few minutes."}

        try:
            index = self._get_index()
            result = self._make_agent(index).run(message.strip(), history)
        except ModelError:
            return 502, {"error": "The assistant is busy right now. Please try again in a minute."}
        except Exception:  # never show internals to the visitor
            return 500, {"error": "Something went wrong on our side. Please try again later."}

        if not result.answer:
            return 502, {"error": "The assistant could not write an answer. "
                                  "Please try again, or ask in different words."}

        links = check_links(result.answer, index, self._config)
        return 200, {
            "answer": result.answer,
            "history": result.history[-MAX_HISTORY_MESSAGES:],
            "unknownLinks": links["unknown_links"],
        }
