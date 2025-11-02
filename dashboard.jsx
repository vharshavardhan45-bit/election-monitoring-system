import React from "react";
import AdminPanel from "./AdminPanel";
import CitizenPanel from "./CitizenPanel";
import ObserverPanel from "./ObserverPanel";
import AnalystPanel from "./AnalystPanel";

function Dashboard({ user, logout }) {
  return (
    <div>
      <div>
        Logged in as <span className="role-label">{user.username}</span> (<span className="role-label">{user.role}</span>)
        <button className="candidate-btn" onClick={logout}>Logout</button>
      </div>
      {user.role === "Admin" && <AdminPanel />}
      {user.role === "Citizen" && <CitizenPanel />}
      {user.role === "Election Observer" && <ObserverPanel />}
      {user.role === "Data Analyst" && <AnalystPanel />}
    </div>
  );
}
export default Dashboard;
