from typing import List, Literal, Optional
from pydantic import BaseModel, EmailStr, Field


class InquiryCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    email: EmailStr
    company: Optional[str] = Field(default="", max_length=140)
    website: Optional[str] = Field(default="", max_length=250)
    selected_tier: str = Field(default="growth", max_length=60)
    billing_cycle: Literal["monthly", "quarterly", "one-time"] = "monthly"
    services: List[str] = Field(default_factory=list)
    monthly_ad_budget: Optional[str] = Field(default="", max_length=80)
    preferred_language: Literal["English", "Español", "Bilingual (EN/ES)"] = "English"
    currency: Literal["USD", "MXN"] = "USD"
    message: str = Field(..., min_length=10, max_length=3000)
    honeypot: Optional[str] = Field(default="", max_length=200)


class InquiryResponse(BaseModel):
    success: bool
    reference_code: str
    message: str
    created_at: str
