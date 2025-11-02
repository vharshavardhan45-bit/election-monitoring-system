import React from "react";
import ResultsPanel from "./ResultsPanel";

function AdminPanel() {
  return (
    <div>
      <h2>Admin Panel</h2>
      <ResultsPanel />
      <h3>System Management</h3>
      <p>Manage election data and ensure platform security (management features can be expanded).</p>
    </div>
  );
}
export default AdminPanel;
