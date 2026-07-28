from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy import TIMESTAMP
from sqlalchemy.sql import func

from app.database import Base


class Listing(Base):

    __tablename__ = "listing_master"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    business_name = Column(
        String(255),
        nullable=False
    )

    category = Column(
        String(100),
        nullable=False
    )

    city = Column(
        String(100),
        nullable=False
    )

    address = Column(
        Text
    )

    phone = Column(
        String(50)
    )

    source = Column(
        String(100)
    )

    created_at = Column(
        TIMESTAMP,
        server_default=func.now()
    )