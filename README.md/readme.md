# Business Listing Dashboard

## Project Overview

This project is a Business Listing Dashboard developed as part of the Data Science Internship assignment.

The application collects business listing data, stores it in a MySQL database, and displays interactive analytics using a React dashboard.

---

## Tech Stack

### Backend
- Python
- FastAPI
- SQLAlchemy
- MySQL
- Pandas

### Frontend
- React
- Axios
- Bootstrap
- Recharts

---

## Features

- Scrape business listing data
- Store data in MySQL database
- REST API using FastAPI
- Dashboard Summary Cards
- City-wise Business Analytics
- Category-wise Business Analytics
- Business Listings Table
- CSV Import Support

---

## Project Structure

```
Business-Listing-Dashboard/

│── backend/
│   ├── app/
│   ├── requirements.txt
│
│── frontend/
│   ├── src/
│   ├── package.json
│
│── business_listings.csv
│── README.md
```

---

## Database

Database: MySQL

Table Name:

```
listing_master
```

---

## API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | / | Home API |
| GET | /all-listings | Get all business listings |
| GET | /city-wise | Get city-wise business count |
| GET | /category-wise | Get category-wise business count |
| GET | /source-wise | Get source-wise business count |
| GET | /dashboard-summary | Dashboard summary |
| POST | /insert-listings | Import CSV data into MySQL |

---

## Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Create Virtual Environment:

```bash
python -m venv venv
```

Activate Environment (Windows):

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run FastAPI:

```bash
python -m uvicorn app.main:app --reload
```

Backend URL:

```
http://127.0.0.1:8000
```

Swagger Documentation:

```
http://127.0.0.1:8000/docs
```

---

## Frontend Setup

Navigate to frontend:

```bash
cd frontend
```

Install packages:

```bash
npm install
```

Run React:

```bash
npm run dev
```

Frontend URL:

```
http://localhost:5173
```

---

## Dashboard Features

- Dashboard Summary Cards
- City-wise Bar Chart
- Category-wise Pie Chart
- Business Listings Table
- Responsive User Interface

---

## CSV Dataset

The project includes:

```
business_listings.csv
```

with cleaned business listing data used for importing into the MySQL database.

---

## Assignment Note

This project was developed for the Honeybee Digital Data Science Internship assignment.

The dashboard demonstrates:

- Data Collection
- Data Cleaning
- Data Storage
- REST API Development
- Data Visualization
- Dashboard Development

---

## Author

**Prashant Yadav**
