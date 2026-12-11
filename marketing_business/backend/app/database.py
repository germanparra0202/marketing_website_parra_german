import json
import sqlite3
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List

from app.core.config import settings


def get_connection(db_path: Path | None = None) -> sqlite3.Connection:
    target_path = db_path or settings.DATABASE_PATH
    target_path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(target_path))
    conn.row_factory = sqlite3.Row
    return conn


def init_db(db_path: Path | None = None) -> None:
    conn = get_connection(db_path)
    try:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS inquiries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                reference_code TEXT NOT NULL UNIQUE,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                company TEXT,
                website TEXT,
                selected_tier TEXT NOT NULL,
                billing_cycle TEXT NOT NULL,
                services_json TEXT NOT NULL,
                monthly_ad_budget TEXT,
                preferred_language TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.commit()
    finally:
        conn.close()


def create_inquiry(payload: Dict[str, Any], db_path: Path | None = None) -> Dict[str, Any]:
    init_db(db_path)
    created_at = datetime.now(timezone.utc).isoformat()
    conn = get_connection(db_path)
    try:
        cursor = conn.cursor()
        # Generate a clean human-readable reference code
        cursor.execute("SELECT COUNT(*) FROM inquiries")
        count = cursor.fetchone()[0] + 1
        reference_code = f"PD-{datetime.now(timezone.utc).strftime('%Y%m')}-{count:04d}"

        cursor.execute(
            """
            INSERT INTO inquiries (
                reference_code,
                name,
                email,
                company,
                website,
                selected_tier,
                billing_cycle,
                services_json,
                monthly_ad_budget,
                preferred_language,
                message,
                created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                reference_code,
                payload["name"],
                payload["email"],
                payload.get("company") or "",
                payload.get("website") or "",
                payload["selected_tier"],
                payload["billing_cycle"],
                json.dumps(payload.get("services") or []),
                payload.get("monthly_ad_budget") or "",
                payload["preferred_language"],
                payload["message"],
                created_at,
            ),
        )
        conn.commit()
        return {
            "id": cursor.lastrowid,
            "reference_code": reference_code,
            "created_at": created_at,
            **payload,
        }
    finally:
        conn.close()


def list_inquiries(limit: int = 25, db_path: Path | None = None) -> List[Dict[str, Any]]:
    init_db(db_path)
    conn = get_connection(db_path)
    try:
        rows = conn.execute(
            """
            SELECT
                id,
                reference_code,
                name,
                email,
                company,
                website,
                selected_tier,
                billing_cycle,
                services_json,
                monthly_ad_budget,
                preferred_language,
                message,
                created_at
            FROM inquiries
            ORDER BY id DESC
            LIMIT ?
            """,
            (limit,),
        ).fetchall()
        results = []
        for row in rows:
            item = dict(row)
            item["services"] = json.loads(item.pop("services_json", "[]"))
            results.append(item)
        return results
    finally:
        conn.close()
