"""Vercel entry point: POST /api/chat. All logic lives in site_agent.service."""
import json
import os
import sys
from http.server import BaseHTTPRequestHandler
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from site_agent.config import build_agent, load_config  # noqa: E402
from site_agent.remote_index import CachedIndex  # noqa: E402
from site_agent.service import MAX_BODY_BYTES, ChatService  # noqa: E402

CONFIG = load_config()
INDEX_URL = os.environ.get("SITE_INDEX_URL") or CONFIG["siteUrl"].rstrip("/") + "/agent/site-index.json"
_index = CachedIndex(INDEX_URL)
# A visitor is waiting: give up well before the platform's limit (maxDuration in vercel.json), so a
# stuck model gives a clear message. The agent is built per question, so the budget is per question.
SERVICE = ChatService(CONFIG, _index.get,
                      lambda index: build_agent(CONFIG, index, timeout=30, time_budget=60, max_retries=1))


class handler(BaseHTTPRequestHandler):
    def _send(self, status: int, payload: dict, origin: str | None = None) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        allowed = SERVICE.allowed_origin(origin)
        if allowed:
            self.send_header("Access-Control-Allow-Origin", allowed)
            self.send_header("Vary", "Origin")
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        origin = self.headers.get("Origin")
        allowed = SERVICE.allowed_origin(origin)
        self.send_response(204 if allowed else 403)
        if allowed:
            self.send_header("Access-Control-Allow-Origin", allowed)
            self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
            self.send_header("Access-Control-Max-Age", "600")
            self.send_header("Vary", "Origin")
        self.end_headers()

    def do_POST(self):
        origin = self.headers.get("Origin")
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            length = 0
        if length > MAX_BODY_BYTES:
            return self._send(413, {"error": "The request is too large."}, origin)
        body = self.rfile.read(length)
        forwarded = self.headers.get("X-Forwarded-For", "")
        client = forwarded.split(",")[0].strip() or self.client_address[0]
        status, payload = SERVICE.handle(body, origin, client)
        self._send(status, payload, origin)

    def do_GET(self):
        self._send(405, {"error": "Use POST."})
