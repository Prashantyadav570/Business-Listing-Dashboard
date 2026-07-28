import { useEffect, useState } from "react";
import api from "../services/api";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function CityChart() {

  const [data, setData] = useState([]);

  useEffect(() => {

    api.get("/city-wise")
      .then((res) => {
        console.log("City Data:", res.data);
        setData(res.data);
      })
      .catch((err) => console.log(err));

  }, []);

  return (

    <div className="card p-3">

      <h4>City Wise Businesses</h4>

      <ResponsiveContainer width="100%" height={300}>

        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="city" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="count" fill="#8884d8" />

        </BarChart>

      </ResponsiveContainer>

    </div>

  );

}