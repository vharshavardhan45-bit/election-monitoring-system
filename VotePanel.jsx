import React, { useState } from "react";

const initialVotes = [0, 0, 0];

function VotePanel() {
  const [votes, setVotes] = useState([...initialVotes]);

  function voteFor(idx) {
    const newVotes = [...votes];
    newVotes[idx]++;
    setVotes(newVotes);
    // In a real app, send to backend here!
  }

  const candidates = ["Alice", "Bob", "Charlie"];

  return (
    <div className="vote-panel">
      <h2>Cast Your Vote</h2>
      {candidates.map((c, idx) => (
        <button className="candidate-btn" key={c} onClick={() => voteFor(idx)}>
          Vote for {c}
        </button>
      ))}
      <div>Votes (not persistent): {votes.join(", ")}</div>
    </div>
  );
}
export default VotePanel;
