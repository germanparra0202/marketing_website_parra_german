from fastapi import APIRouter

from app.data.catalog import (
    FAQS,
    FOUNDER_PROFILE,
    ONE_TIME_PACKAGES,
    PRICING_TIERS,
    PROCESS_STEPS,
    SERVICES,
)

router = APIRouter(tags=["catalog"])


@router.get("/catalog")
def get_full_catalog():
    return {
        "services": SERVICES,
        "pricing_tiers": PRICING_TIERS,
        "one_time_packages": ONE_TIME_PACKAGES,
        "process_steps": PROCESS_STEPS,
        "profile": FOUNDER_PROFILE,
        "faqs": FAQS,
    }


@router.get("/services")
def get_services():
    return SERVICES


@router.get("/pricing")
def get_pricing():
    return {
        "tiers": PRICING_TIERS,
        "one_time_packages": ONE_TIME_PACKAGES,
    }


@router.get("/profile")
def get_profile():
    return FOUNDER_PROFILE
