from pathlib import Path
from fastapi.testclient import TestClient

from app.core.config import settings
from app.database import init_db
from main import app


def test_health_and_catalog():
    with TestClient(app) as client:
        health = client.get("/api/health")
        assert health.status_code == 200
        assert health.json()["status"] == "ok"

        catalog = client.get("/api/catalog")
        assert catalog.status_code == 200
        body = catalog.json()
        assert len(body["services"]) == 6
        assert len(body["pricing_tiers"]) == 3
        assert len(body["one_time_packages"]) == 3
        assert body["profile"]["founder_name"] == "German Parra"

        catalog_es = client.get(
            "/api/catalog?lang=es",
            headers={"x-vercel-ip-country": "MX"},
        )
        assert catalog_es.status_code == 200
        body_es = catalog_es.json()
        assert len(body_es["services"]) == 6
        assert len(body_es["pricing_tiers"]) == 3
        assert body_es["services"][0]["title"] == "Sitios Web de Alta Conversión"
        assert body_es["pricing_tiers"][1]["name"] == "Crecimiento"
        assert body_es["geo"] == {"country": "MX", "is_mexico": True}
        assert body_es["pricing_tiers"][0]["mxn_monthly_price"] == 10000
        assert body_es["pricing_tiers"][1]["mxn_monthly_price"] == 20800
        assert body_es["pricing_tiers"][2]["mxn_monthly_price"] == 38400
        assert body_es["one_time_packages"][0]["mxn_price"] == "$19,200 MXN"

        catalog_us = client.get(
            "/api/catalog?lang=es",
            headers={"x-vercel-ip-country": "US"},
        )
        assert catalog_us.status_code == 200
        assert catalog_us.json()["geo"] == {"country": "US", "is_mexico": False}


def test_inquiry_lifecycle(tmp_path: Path, monkeypatch):
    test_db = tmp_path / "test_inquiries.db"
    monkeypatch.setattr(settings, "DATABASE_PATH", test_db)
    monkeypatch.setattr(settings, "SMTP_USER", "")
    monkeypatch.setattr(settings, "SMTP_PASSWORD", "")
    init_db(test_db)

    payload = {
        "name": "Elena Martinez",
        "email": "elena@austinroasters.example",
        "company": "Austin Roasters",
        "website": "https://austinroasters.example",
        "selected_tier": "growth",
        "billing_cycle": "quarterly",
        "services": ["Paid Search & Social Ads", "Bilingual Marketing (EN / ES)"],
        "monthly_ad_budget": "$3,000 - $8,000",
        "preferred_language": "Bilingual (EN/ES)",
        "message": "Looking to redesign our storefront site and launch English and Spanish Google Ads.",
    }

    with TestClient(app) as client:
        created = client.post("/api/inquiries", json=payload)
        assert created.status_code == 201
        data = created.json()
        assert data["success"] is True
        assert data["reference_code"].startswith("PD-")

        listing = client.get("/api/inquiries")
        assert listing.status_code == 200
        inquiries = listing.json()["inquiries"]
        assert len(inquiries) == 1
        assert inquiries[0]["email"] == payload["email"]
        assert inquiries[0]["selected_tier"] == "growth"


def test_serves_built_frontend():
    with TestClient(app) as client:
        index_res = client.get("/")
        assert index_res.status_code == 200
        assert "Parra Digital" in index_res.text

        headshot_res = client.get("/assets/headshot.jpg")
        assert headshot_res.status_code == 200
        assert headshot_res.headers["content-type"].startswith("image/")


def test_vercel_serverless_defaults(monkeypatch, tmp_path: Path):
    from app.core.config import _default_database_path

    monkeypatch.delenv("DATABASE_PATH", raising=False)
    monkeypatch.setenv("VERCEL", "1")
    assert _default_database_path() == Path("/tmp/parra_digital_inquiries.db")

    # Verify lazy SQLite table initialization works even without lifespan
    lazy_db = tmp_path / "cold_start.db"
    monkeypatch.setattr(settings, "DATABASE_PATH", lazy_db)
    client = TestClient(app)
    res = client.get("/api/inquiries")
    assert res.status_code == 200
    assert res.json() == {"inquiries": []}


def test_inquiry_dispatches_smtp_email(tmp_path: Path, monkeypatch):
    import smtplib

    test_db = tmp_path / "smtp_inquiries.db"
    monkeypatch.setattr(settings, "DATABASE_PATH", test_db)
    monkeypatch.setattr(settings, "SMTP_HOST", "smtp.gmail.com")
    monkeypatch.setattr(settings, "SMTP_PORT", 587)
    monkeypatch.setattr(settings, "SMTP_USER", "sender@example.com")
    monkeypatch.setattr(settings, "SMTP_PASSWORD", "app-password")
    monkeypatch.setattr(settings, "CONTACT_RECEIVER_EMAIL", "receiver@example.com")
    init_db(test_db)

    captured = {}

    class FakeSMTP:
        def __init__(self, host, port, timeout=None):
            captured["host"] = host
            captured["port"] = port
            captured["timeout"] = timeout

        def __enter__(self):
            return self

        def __exit__(self, exc_type, exc, tb):
            return False

        def starttls(self):
            captured["starttls"] = True

        def login(self, user, password):
            captured["login"] = (user, password)

        def sendmail(self, from_addr, to_addr, message):
            captured["from"] = from_addr
            captured["to"] = to_addr
            captured["message"] = message

    monkeypatch.setattr(smtplib, "SMTP", FakeSMTP)

    payload = {
        "name": "Alex Rivera",
        "email": "alex@company.example",
        "company": "Hill Country Dental",
        "website": "https://hillcountrydental.example",
        "selected_tier": "growth",
        "billing_cycle": "monthly",
        "services": ["High-Converting Websites"],
        "monthly_ad_budget": "$1,500 – $3,000 / mo",
        "preferred_language": "English",
        "message": "We want a faster website and better Google Ads tracking.",
    }

    with TestClient(app) as client:
        res = client.post("/api/inquiries", json=payload)
        assert res.status_code == 201

    assert captured["host"] == "smtp.gmail.com"
    assert captured["port"] == 587
    assert captured["starttls"] is True
    assert captured["login"] == ("sender@example.com", "app-password")
    assert captured["from"] == "sender@example.com"
    assert captured["to"] == "receiver@example.com"
    from email import message_from_string
    from email.header import decode_header

    parsed = message_from_string(captured["message"])
    decoded_subject = "".join(
        part.decode(enc or "utf-8") if isinstance(part, bytes) else part
        for part, enc in decode_header(parsed["Subject"])
    )
    assert parsed["Reply-To"] == "alex@company.example"
    assert "[Parra Digital] New Inquiry" in decoded_subject


def test_inquiry_honeypot_ignores_bots(tmp_path: Path, monkeypatch):
    import smtplib

    test_db = tmp_path / "honeypot.db"
    monkeypatch.setattr(settings, "DATABASE_PATH", test_db)
    monkeypatch.setattr(settings, "SMTP_USER", "sender@example.com")
    monkeypatch.setattr(settings, "SMTP_PASSWORD", "app-password")
    init_db(test_db)

    smtp_called = False

    def fail_smtp(*args, **kwargs):
        nonlocal smtp_called
        smtp_called = True
        raise AssertionError("SMTP should not be invoked for honeypot submissions")

    monkeypatch.setattr(smtplib, "SMTP", fail_smtp)

    payload = {
        "name": "Spam Bot",
        "email": "bot@spam.example",
        "message": "Buy cheap backlinks today from our automated script.",
        "honeypot": "http://spam.example",
    }

    with TestClient(app) as client:
        res = client.post("/api/inquiries", json=payload)
        assert res.status_code == 201
        assert res.json()["success"] is True
        listing = client.get("/api/inquiries")
        assert listing.json() == {"inquiries": []}

    assert smtp_called is False
