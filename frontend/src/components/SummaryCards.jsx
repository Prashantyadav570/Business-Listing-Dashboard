import { useEffect, useState } from "react";
import api from "../services/api";

export default function SummaryCards() {

  const [summary, setSummary] = useState({
    total_businesses: 0,
    total_cities: 0,
    total_categories: 0,
  });

  useEffect(() => {
    api
      .get("/dashboard-summary")
      .then((res) => setSummary(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: "20px",
        marginBottom: "25px",
      }}
    >

      {/* Total Businesses */}

      <div className="card bg-primary text-white shadow">
        <div className="card-body text-center">
          <h5>Total Businesses</h5>
          <h1>{summary.total_businesses}</h1>
        </div>
      </div>

      {/* Total Cities */}

      <div className="card bg-success text-white shadow">
        <div className="card-body text-center">
          <h5>Total Cities</h5>
          <h1>{summary.total_cities}</h1>
        </div>
      </div>

      {/* Total Categories */}

      <div className="card bg-warning text-dark shadow">
        <div className="card-body text-center">
          <h5>Total Categories</h5>
          <h1>{summary.total_categories}</h1>
        </div>
      </div>

    </div>

  );
}