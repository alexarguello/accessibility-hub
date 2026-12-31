"""Loads the site index from the live site over HTTP, for a server that has no copy of the site.

Same contract as load_from_directory: site-index.json plus one text file per page.
"""
from __future__ import annotations

import json
import time
import urllib.request
from typing import Callable
from urllib.parse import urljoin, urlparse

from .site_index import SiteIndex


def _http_get(url: str, timeout: float = 15) -> str:
    request = urllib.request.Request(url, headers={"User-Agent": "site-agent"})
    with urllib.request.urlopen(request, timeout=timeout) as response:
        return response.read().decode("utf-8")


def load_from_url(index_url: str, fetch: Callable[[str], str] = _http_get) -> SiteIndex:
    """Fetch site-index.json now; fetch each page's text the first time it is read."""
    data = json.loads(fetch(index_url))
    host = urlparse(index_url).netloc
    texts: dict[str, str] = {}

    def read_text(page: dict) -> str:
        text_path = page.get("text", "")
        url = urljoin(index_url, text_path)
        # The index is data from the network: never follow it to another host.
        if not text_path or urlparse(url).netloc != host:
            raise FileNotFoundError(f"Page has no text file on {host}: {page.get('path')}")
        if url not in texts:
            texts[url] = fetch(url)
        return texts[url]

    return SiteIndex(data, read_text)


class CachedIndex:
    """Keeps the loaded index for a while, so a warm server does not refetch it on every question."""

    def __init__(self, index_url: str, ttl_seconds: float = 600,
                 loader: Callable[[str], SiteIndex] = load_from_url,
                 clock: Callable[[], float] = time.monotonic):
        self._url = index_url
        self._ttl = ttl_seconds
        self._loader = loader
        self._clock = clock
        self._index: SiteIndex | None = None
        self._loaded_at = 0.0

    def get(self) -> SiteIndex:
        now = self._clock()
        if self._index is None or now - self._loaded_at > self._ttl:
            self._index = self._loader(self._url)
            self._loaded_at = now
        return self._index
