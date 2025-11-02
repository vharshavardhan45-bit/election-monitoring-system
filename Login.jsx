import React, { useState } from "react";

const roles = ["Admin", "Citizen", "Election Observer", "Data Analyst"];

function Login({ onLogin, switchToSignUp }) {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState(roles[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ username, role });
  };

  return (
    <div className="auth-form">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            placeholder="Username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="form-group">
          <select 
            value={role} 
            onChange={(e) => setRole(e.target.value)}
            required
          >
            {roles.map(r => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
        <button type="submit" className="auth-btn">Login</button>
      </form>
      {switchToSignUp && (
        <p className="auth-switch">
          Don't have an account? <button onClick={switchToSignUp} className="link-btn">Sign Up</button>
        </p>
      )}
    </div>
  );
}

export default Login;
