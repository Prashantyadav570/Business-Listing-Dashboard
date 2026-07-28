import { useEffect, useState } from "react";
import api from "../services/api";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Tooltip,
  Legend,
} from "recharts";

export default function CategoryChart() {

  const [data, setData] = useState([]);

  useEffect(() => {

    api.get("/category-wise")
      .then((res) => {
        console.log("Category Data:", res.data);
        setData(res.data);
      });

  }, []);

  return (

    <div className="card p-3">

      <h4>Category Wise Businesses</h4>

      <ResponsiveContainer width="100%" height={300}>

        <PieChart>

          <Pie
            data={data}
            dataKey="count"
            nameKey="category"
            outerRadius={100}
            label
          />

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>

  );

}