# 📊 Business Listing Dashboard

## Overview

This project is a Business Listing Dashboard developed as part of a Data Science Internship assignment.

The application demonstrates the complete data pipeline from collecting business listing data to storing it in a MySQL database, exposing REST APIs using FastAPI, and visualizing the results with a React dashboard.

---

## Features

- Business listing dataset (500 records)
- CSV import into MySQL
- FastAPI REST APIs
- SQLAlchemy ORM
- MySQL Database
- React Dashboard
- Dashboard Summary
- City-wise Analytics
- Category-wise Analytics
- Source-wise Analytics
- Business Listing Table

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
- Vite
- Axios
- Recharts
- Bootstrap

### Database
- MySQL

---

## Project Structure

```
Business-Listing-Dashboard
│
├── backend
├── frontend
├── business_listings.csv
├── database
│   └── business_dashboard.sql
├── README.md
└── requirements.txt
```

---

## API Endpoints

| Method | Endpoint |
|---------|----------|
| GET | /dashboard-summary |
| GET | /all-listings |
| GET | /city-wise |
| GET | /category-wise |
| GET | /source-wise |
| POST | /insert-listings |

---

## Installation

### Backend

```bash
cd backend
pip install -r requirements.txt
python -m uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Learning Outcomes

This project helped me learn:

- Web scraping workflow
- Data cleaning
- MySQL database design
- REST API development
- SQLAlchemy ORM
- React API integration
- Dashboard development

---

## Author

**Prashant Yadav**

BCA Student | Aspiring Data Analyst / Data Science Enthusiast
