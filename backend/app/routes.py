from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import pandas as pd

from app.dependencies import get_db
from app.models import Listing
from app import crud

router = APIRouter()


@router.get("/")
def home():
    return {
        "message": "Business Listing Dashboard API Running 🚀"
    }


@router.get("/all-listings")
def all_listings(db: Session = Depends(get_db)):
    return crud.get_all_listings(db)


@router.get("/city-wise")
def city_wise(db: Session = Depends(get_db)):
    return crud.get_city_wise(db)


@router.get("/category-wise")
def category_wise(db: Session = Depends(get_db)):
    return crud.get_category_wise(db)


@router.get("/source-wise")
def source_wise(db: Session = Depends(get_db)):
    return crud.get_source_wise(db)


@router.get("/dashboard-summary")
def dashboard_summary(db: Session = Depends(get_db)):
    return crud.get_dashboard_summary(db)


@router.post("/insert-listings")
def insert_listings(db: Session = Depends(get_db)):

    try:

        df = pd.read_csv("business_listings.csv")

        db.query(Listing).delete()

        db.commit()

        for _, row in df.iterrows():

            listing = Listing(

                business_name=row["business_name"],
                category=row["category"],
                city=row["city"],
                address=row["address"],
                phone=row["phone"],
                source=row["source"]

            )

            db.add(listing)

        db.commit()

        return {
            "message": f"{len(df)} listings inserted successfully"
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )