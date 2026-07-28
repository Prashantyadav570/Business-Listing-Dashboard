import "./App.css";

import SummaryCards from "./components/SummaryCards";
import CityChart from "./components/CityChart";
import CategoryChart from "./components/CategoryChart";
import ListingTable from "./components/ListingTable";

function App() {
  return (
    <div className="container">

      <h2 className="text-center my-4 fw-bold">
Business Listings Analytics Dashboard
</h2>

      <SummaryCards />

      <div className="charts">

        <CityChart />

        <CategoryChart />

      </div>

      <ListingTable />

    </div>
    
    
    
  );
}

export default App;