from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models import Listing


def get_all_listings(db: Session):
    return db.query(Listing).all()


def get_city_wise(db: Session):
    rows = (
        db.query(
            Listing.city,
            func.count(Listing.id).label("count")
        )
        .group_by(Listing.city)
        .all()
    )

    return [
        {
            "city": row.city,
            "count": row.count
        }
        for row in rows
    ]


def get_category_wise(db: Session):
    rows = (
        db.query(
            Listing.category,
            func.count(Listing.id).label("count")
        )
        .group_by(Listing.category)
        .all()
    )

    return [
        {
            "category": row.category,
            "count": row.count
        }
        for row in rows
    ]


def get_source_wise(db: Session):
    rows = (
        db.query(
            Listing.source,
            func.count(Listing.id).label("count")
        )
        .group_by(Listing.source)
        .all()
    )

    return [
        {
            "source": row.source,
            "count": row.count
        }
        for row in rows
    ]


def get_dashboard_summary(db: Session):

    total_businesses = db.query(Listing).count()

    total_cities = (
        db.query(Listing.city)
        .distinct()
        .count()
    )

    total_categories = (
        db.query(Listing.category)
        .distinct()
        .count()
    )

    return {
        "total_businesses": total_businesses,
        "total_cities": total_cities,
        "total_categories": total_categories
    }