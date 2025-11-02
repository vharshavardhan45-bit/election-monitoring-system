import React, { useState } from "react";
import ElectionList from "./ElectionList";
import VotePanel from "./VotePanel";
import ResultsPanel from "./ResultsPanel";

function CitizenPanel() {
  const [issues, setIssues] = useState([]);
  const [issueText, setIssueText] = useState("");
  const [discussion, setDiscussion] = useState([]);
  const [comment, setComment] = useState("");

  const reportIssue = () => {
    if (issueText.trim()) {
      setIssues([...issues, issueText]);
      setIssueText("");
    }
  };

  const postComment = () => {
    if (comment.trim()) {
      setDiscussion([...discussion, comment]);
      setComment("");
    }
  };

  return (
    <div>
      <ElectionList />
      <VotePanel />
      <ResultsPanel />
      <h3>Report an Issue</h3>
      <input
        value={issueText}
        onChange={e => setIssueText(e.target.value)}
        placeholder="Describe your issue"
      />
      <button className="candidate-btn" onClick={reportIssue}>Submit</button>
      <ul>
        {issues.map((issue, idx) => <li key={idx}>{issue}</li>)}
      </ul>
      <h3>Civic Discussion</h3>
      <input
        value={comment}
        onChange={e => setComment(e.target.value)}
        placeholder="Post a comment"
      />
      <button className="candidate-btn" onClick={postComment}>Post</button>
      <ul>
        {discussion.map((msg, idx) => <li key={idx}>{msg}</li>)}
      </ul>
    </div>
  );
}
export default CitizenPanel;
