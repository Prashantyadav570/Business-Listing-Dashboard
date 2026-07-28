import { useEffect, useState } from "react";
import api from "../services/api";

export default function BusinessTable() {

  const [businesses, setBusinesses] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get("/all-listings")
      .then((res) => {
        setBusinesses(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  const filteredBusinesses = businesses.filter((item) =>
    item.business_name.toLowerCase().includes(search.toLowerCase()) ||
    item.city.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="card p-3 mt-4">

      <h4>Business Listings</h4>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="🔍 Search by Business, City or Category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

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

          {filteredBusinesses.map((item) => (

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