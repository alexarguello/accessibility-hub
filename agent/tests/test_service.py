"""Tests for the web side: index over HTTP, request checks, rate limit. No network, no key."""
import json
import unittest

from site_agent.agent import Agent
from site_agent.model_client import ModelError
from site_agent.prompt import build_system_prompt
from site_agent.remote_index import CachedIndex, load_from_url
from site_agent.service import ChatService, RateLimiter
from site_agent.tools import Tools
from tests.test_agent import CONFIG, FakeClient, make_index, text

ORIGIN = "https://example.org"
CONFIG_WEB = {**CONFIG, "allowedOrigins": [ORIGIN]}


def make_service(*messages, limiter=None, client=None):
    index = make_index()
    fake = client or FakeClient(*messages)

    def make_agent(idx):
        return Agent(fake, Tools(idx), build_system_prompt(CONFIG_WEB, idx))

    return ChatService(CONFIG_WEB, lambda: index, make_agent, limiter), fake


def post(service, payload, origin=ORIGIN, key="1.2.3.4"):
    body = payload if isinstance(payload, bytes) else json.dumps(payload).encode()
    return service.handle(body, origin, key)


class RemoteIndexTests(unittest.TestCase):
    def fetcher(self, log):
        pages = {"https://example.org/hub/agent/site-index.json": json.dumps({
            "site": "https://example.org/hub/",
            "pages": [{"url": "https://example.org/hub/docs/a/", "path": "/hub/docs/a/",
                       "text": "/hub/agent/pages/a.md", "title": "A"},
                      {"url": "https://example.org/hub/docs/b/", "path": "/hub/docs/b/",
                       "text": "https://evil.test/b.md", "title": "B"}]}),
            "https://example.org/hub/agent/pages/a.md": "# A\n\nBody."}

        def fetch(url):
            log.append(url)
            return pages[url]
        return fetch

    def test_reads_page_text_once_and_caches_it(self):
        log = []
        index = load_from_url("https://example.org/hub/agent/site-index.json", self.fetcher(log))
        self.assertEqual(index.get_page("/hub/docs/a/")[1], "# A\n\nBody.")
        index.get_page("/hub/docs/a/")
        self.assertEqual(len(log), 2)  # the index and the page, each once

    def test_never_follows_a_text_path_to_another_host(self):
        log = []
        index = load_from_url("https://example.org/hub/agent/site-index.json", self.fetcher(log))
        with self.assertRaises(FileNotFoundError):
            index.get_page("/hub/docs/b/")
        self.assertNotIn("https://evil.test/b.md", log)

    def test_cached_index_reloads_after_ttl(self):
        now = [0.0]
        loads = []
        cache = CachedIndex("u", ttl_seconds=10, loader=lambda url: loads.append(url) or object(),
                            clock=lambda: now[0])
        first = cache.get()
        self.assertIs(cache.get(), first)
        now[0] = 11
        self.assertIsNot(cache.get(), first)
        self.assertEqual(len(loads), 2)


class ChatServiceTests(unittest.TestCase):
    def test_answers_a_question(self):
        service, _ = make_service(text("Read [Vision](https://example.org/hub/docs/vision/)."))
        status, body = post(service, {"message": "What is there for blind users?"})
        self.assertEqual(status, 200)
        self.assertIn("Vision", body["answer"])
        self.assertEqual(body["unknownLinks"], [])
        self.assertEqual([m["role"] for m in body["history"]], ["user", "assistant"])

    def test_flags_a_link_that_is_not_a_page(self):
        service, _ = make_service(text("See https://example.org/hub/docs/made-up/ ."))
        _, body = post(service, {"message": "hello"})
        self.assertEqual(body["unknownLinks"], ["https://example.org/hub/docs/made-up/"])

    def test_rejects_other_origins_and_missing_origin(self):
        service, fake = make_service()
        self.assertEqual(post(service, {"message": "hi"}, origin="https://other.test")[0], 403)
        self.assertEqual(post(service, {"message": "hi"}, origin=None)[0], 403)
        self.assertEqual(fake.requests, [])

    def test_rejects_bad_requests(self):
        service, fake = make_service()
        for payload in (b"not json", {"message": ""}, {"message": 5}, {"message": "x" * 1001},
                        {"message": "hi", "history": "no"},
                        {"message": "hi", "history": [{"role": "system", "content": "x"}]},
                        {"message": "hi", "history": [{"role": "user", "content": 3}]}):
            self.assertEqual(post(service, payload)[0], 400, payload)
        self.assertEqual(post(service, b"x" * 20000)[0], 413)
        self.assertEqual(fake.requests, [])

    def test_history_is_trimmed_and_passed_on(self):
        service, fake = make_service(text("ok"))
        history = [{"role": "user" if i % 2 == 0 else "assistant", "content": f"m{i}"} for i in range(10)]
        post(service, {"message": "next", "history": history})
        sent = fake.requests[0]["messages"]
        self.assertEqual([m["content"] for m in sent[1:-1]], ["m4", "m5", "m6", "m7", "m8", "m9"])

    def test_rate_limit_applies_per_client(self):
        now = [0.0]
        limiter = RateLimiter(limit=2, window_seconds=60, clock=lambda: now[0])
        service, _ = make_service(text("a"), text("b"), text("c"), text("d"), limiter=limiter)
        self.assertEqual(post(service, {"message": "1"})[0], 200)
        self.assertEqual(post(service, {"message": "2"})[0], 200)
        self.assertEqual(post(service, {"message": "3"})[0], 429)
        self.assertEqual(post(service, {"message": "3"}, key="other")[0], 200)
        now[0] = 61
        self.assertEqual(post(service, {"message": "4"})[0], 200)

    def test_blank_answer_becomes_a_clear_error(self):
        service, _ = make_service(text(""), text(""))
        status, body = post(service, {"message": "hi"})
        self.assertEqual(status, 502)
        self.assertIn("could not write an answer", body["error"])

    def test_model_failure_hides_the_detail(self):
        class Broken:
            def complete(self, messages, tools=None):
                raise ModelError("Model request failed (429): secret detail", status=429)

        service, _ = make_service(client=Broken())
        status, body = post(service, {"message": "hi"})
        self.assertEqual(status, 502)
        self.assertNotIn("secret", json.dumps(body))

    def test_unexpected_error_hides_the_detail(self):
        service = ChatService(CONFIG_WEB, lambda: (_ for _ in ()).throw(RuntimeError("db password")),
                              lambda idx: None)
        status, body = post(service, {"message": "hi"})
        self.assertEqual(status, 500)
        self.assertNotIn("password", json.dumps(body))


if __name__ == "__main__":
    unittest.main()
