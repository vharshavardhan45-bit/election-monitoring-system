import React, { useState } from "react";
import ResultsPanel from "./ResultsPanel";
function ObserverPanel() {
  const [reports, setReports] = useState([]);
  const [reportText, setReportText] = useState("");

  const submitReport = () => {
    if (reportText.trim()) {
      setReports([...reports, reportText]);
      setReportText("");
    }
  };

  return (
    <div>
      <ResultsPanel />
      <h3>Report Anomaly or Observation</h3>
      <input
        value={reportText}
        onChange={e => setReportText(e.target.value)}
        placeholder="Describe anomaly or observation"
      />
      <button className="candidate-btn" onClick={submitReport}>Submit</button>
      <ul>
        {reports.map((report, idx) => <li key={idx}>{report}</li>)}
      </ul>
    </div>
  );
}
export default ObserverPanel;
