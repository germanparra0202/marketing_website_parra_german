from fastapi import APIRouter, Request, Response

from app.data.catalog import get_catalog_for_lang

router = APIRouter(tags=["catalog"])


def _resolve_geo(request: Request, country_override: str | None = None) -> dict:
    raw = (
        country_override
        or request.headers.get("x-vercel-ip-country")
        or ""
    ).strip().upper()
    country = raw if len(raw) == 2 and raw.isalpha() else ""
    return {
        "country": country or "US",
        "is_mexico": country == "MX",
    }


@router.get("/catalog")
def get_full_catalog(
    request: Request,
    response: Response,
    lang: str = "en",
    country: str | None = None,
):
    response.headers["Cache-Control"] = "private, no-store"
    response.headers["Vary"] = "x-vercel-ip-country"
    return {
        **get_catalog_for_lang(lang),
        "geo": _resolve_geo(request, country),
    }


@router.get("/services")
def get_services(lang: str = "en"):
    return get_catalog_for_lang(lang)["services"]


@router.get("/pricing")
def get_pricing(
    request: Request,
    response: Response,
    lang: str = "en",
    country: str | None = None,
):
    response.headers["Cache-Control"] = "private, no-store"
    response.headers["Vary"] = "x-vercel-ip-country"
    data = get_catalog_for_lang(lang)
    return {
        "tiers": data["pricing_tiers"],
        "one_time_packages": data["one_time_packages"],
        "geo": _resolve_geo(request, country),
    }


@router.get("/profile")
def get_profile(lang: str = "en"):
    return get_catalog_for_lang(lang)["profile"]
