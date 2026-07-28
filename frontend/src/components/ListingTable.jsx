import { useEffect, useState } from "react";
import api from "../services/api";

export default function ListingTable() {

  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    api.get("/all-listings")
      .then((res) => setRows(res.data))
      .catch(console.error);

  }, []);

  const filteredRows = rows.filter((item) =>
    item.business_name.toLowerCase().includes(search.toLowerCase()) ||
    item.city.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="card p-3">

      <div className="d-flex justify-content-between align-items-center mb-3">

        <h3>Business Listings</h3>

        <input
          type="text"
          className="form-control"
          style={{ width: "300px" }}
          placeholder="🔍 Search business..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <p>
        Showing <b>{filteredRows.length}</b> businesses
      </p>

      <table className="table table-striped table-hover">

        <thead>

          <tr>
            <th>Name</th>
            <th>City</th>
            <th>Category</th>
            <th>Phone</th>
          </tr>

        </thead>

        <tbody>

          {filteredRows.map((item) => (

            <tr key={item.id}>
              <td>{item.business_name}</td>
              <td>{item.city}</td>
              <td>{item.category}</td>
              <td>{item.phone}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}