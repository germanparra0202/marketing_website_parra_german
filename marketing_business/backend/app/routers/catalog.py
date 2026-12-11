from fastapi import APIRouter

from app.data.catalog import get_catalog_for_lang

router = APIRouter(tags=["catalog"])


@router.get("/catalog")
def get_full_catalog(lang: str = "en"):
    return get_catalog_for_lang(lang)


@router.get("/services")
def get_services(lang: str = "en"):
    return get_catalog_for_lang(lang)["services"]


@router.get("/pricing")
def get_pricing(lang: str = "en"):
    data = get_catalog_for_lang(lang)
    return {
        "tiers": data["pricing_tiers"],
        "one_time_packages": data["one_time_packages"],
    }


@router.get("/profile")
def get_profile(lang: str = "en"):
    return get_catalog_for_lang(lang)["profile"]
