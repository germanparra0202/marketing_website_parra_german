import logging
import smtplib
from datetime import datetime, timezone
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from fastapi import APIRouter, HTTPException, status

from app.core.config import settings
from app.database import create_inquiry, list_inquiries
from app.schemas.inquiry import InquiryCreate, InquiryResponse

router = APIRouter(prefix="/inquiries", tags=["inquiries"])
logger = logging.getLogger("uvicorn")


def _send_inquiry_email(record: dict) -> bool:
    if (
        not settings.SMTP_USER
        or not settings.SMTP_PASSWORD
        or settings.SMTP_USER == "your-email@gmail.com"
        or settings.SMTP_PASSWORD == "your-app-specific-password"
    ):
        logger.warning(
            "SMTP credentials not configured; skipping email dispatch for %s.",
            record["reference_code"],
        )
        return False

    try:
        msg = MIMEMultipart()
        msg["From"] = settings.SMTP_USER
        msg["To"] = settings.CONTACT_RECEIVER_EMAIL
        msg["Reply-To"] = record["email"]
        msg["Subject"] = (
            f"[Parra Digital] New Inquiry {record['reference_code']} — {record['name']}"
        )
        body = (
            f"Reference: {record['reference_code']}\n"
            f"Name: {record['name']}\n"
            f"Email: {record['email']}\n"
            f"Company: {record.get('company') or 'N/A'}\n"
            f"Website: {record.get('website') or 'N/A'}\n"
            f"Selected Tier: {record['selected_tier']} ({record['billing_cycle']})\n"
            f"Currency: {record.get('currency') or 'USD'}\n"
            f"Services: {', '.join(record.get('services') or []) or 'General'}\n"
            f"Ad Budget: {record.get('monthly_ad_budget') or 'Unspecified'}\n"
            f"Language: {record['preferred_language']}\n\n"
            f"Message:\n{record['message']}\n"
        )
        msg.attach(MIMEText(body, "plain"))

        with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT, timeout=15) as server:
            server.starttls()
            server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
            server.sendmail(
                settings.SMTP_USER, settings.CONTACT_RECEIVER_EMAIL, msg.as_string()
            )
        logger.info(
            "Inquiry email %s sent successfully to %s",
            record["reference_code"],
            settings.CONTACT_RECEIVER_EMAIL,
        )
        return True
    except Exception as exc:
        logger.error("Failed to dispatch inquiry email %s: %s", record["reference_code"], exc)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Your inquiry could not be emailed right now. Please try again or reach out directly.",
        ) from exc


@router.post("", response_model=InquiryResponse, status_code=status.HTTP_201_CREATED)
@router.post("/", response_model=InquiryResponse, status_code=status.HTTP_201_CREATED, include_in_schema=False)
async def submit_inquiry(inquiry: InquiryCreate):
    if inquiry.honeypot and inquiry.honeypot.strip():
        logger.info("Ignoring honeypot spam submission from %s", inquiry.email)
        return InquiryResponse(
            success=True,
            reference_code="PD-RECEIVED",
            message="Inquiry received. German will review your goals and follow up within one business day.",
            created_at=datetime.now(timezone.utc).isoformat(),
        )

    payload = inquiry.model_dump(exclude={"honeypot"})
    record = create_inquiry(payload)
    logger.info(
        "Saved inquiry %s from %s (%s) for tier=%s",
        record["reference_code"],
        record["name"],
        record["email"],
        record["selected_tier"],
    )
    _send_inquiry_email(record)
    return InquiryResponse(
        success=True,
        reference_code=record["reference_code"],
        message="Inquiry received. German will review your goals and follow up within one business day.",
        created_at=record["created_at"],
    )


@router.get("")
@router.get("/", include_in_schema=False)
async def get_recent_inquiries(limit: int = 20):
    bounded_limit = max(1, min(limit, 100))
    return {"inquiries": list_inquiries(limit=bounded_limit)}
