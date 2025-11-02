import React, { useState } from "react";

const candidates = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" }
];

function ResultsPanel() {
  // Simulated votes for demonstration.
  const results = [12, 19, 8];

  return (
    <div className="results-panel">
      <h2>Live Results</h2>
      <table className="result-table">
        <thead>
          <tr>
            <th>Candidate</th>
            <th>Votes</th>
          </tr>
        </thead>
        <tbody>
          {candidates.map((c, idx) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{results[idx]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default ResultsPanel;
