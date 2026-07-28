from pydantic import BaseModel
from datetime import datetime


class ListingBase(BaseModel):
    business_name: str
    category: str
    city: str
    address: str
    phone: str
    source: str


class ListingCreate(ListingBase):
    pass


class ListingResponse(ListingBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


class SummaryResponse(BaseModel):
    total_businesses: int
    total_cities: int
    total_categories: int