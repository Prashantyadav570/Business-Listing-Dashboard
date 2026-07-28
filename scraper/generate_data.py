import pandas as pd
import random
from faker import Faker

fake = Faker("en_IN")

categories = [
    "Restaurant",
    "Hospital",
    "School",
    "Gym",
    "Cafe",
    "Hotel",
    "Medical Store",
    "Salon",
    "Electronics",
    "Supermarket",
    "Bakery",
    "Clothing Store",
    "Furniture",
    "Travel Agency",
    "Car Service"
]

cities = [
    "Mumbai",
    "Pune",
    "Delhi",
    "Bangalore",
    "Hyderabad",
    "Ahmedabad",
    "Surat",
    "Jaipur",
    "Nagpur",
    "Chennai"
]

sources = [
    "Sample Dataset"
]

records = []

for i in range(500):

    category = random.choice(categories)

    business_name = f"{fake.last_name()} {category}"

    city = random.choice(cities)

    address = fake.address().replace("\n", ", ")

    phone = fake.phone_number()

    source = random.choice(sources)

    records.append({
        "business_name": business_name,
        "category": category,
        "city": city,
        "address": address,
        "phone": phone,
        "source": source
    })

df = pd.DataFrame(records)

df.to_csv("business_listings.csv", index=False)

print("500 Business Listings Generated Successfully")