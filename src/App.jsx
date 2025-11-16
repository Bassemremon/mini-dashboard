import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import ChartPlaceholder from "./components/ChartPlaceholder";
import DataTable from "./components/DataTable";
import "./index.css";

function App() {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="stats-grid">
          <StatCard title="Users" value="1,245" />
          <StatCard title="Revenue" value="LE 12,300" />
          <StatCard title="Orders" value="532" />
        </div>
        <ChartPlaceholder />
        <DataTable />
      </div>
    </div>
  );
}

export default App;
