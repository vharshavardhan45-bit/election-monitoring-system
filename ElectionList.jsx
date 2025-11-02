import React from "react";

const candidates = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" }
];

function ElectionList() {
  return (
    <div className="election-list">
      <h2>Current Candidates</h2>
      <ul>
        {candidates.map(c => (
          <li key={c.id}>{c.name}</li>
        ))}
      </ul>
    </div>
  );
}
export default ElectionList;
