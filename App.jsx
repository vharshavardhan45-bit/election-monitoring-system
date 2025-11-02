import React, { useState } from "react";
import Login from "./Login";
import SignUp from "./SignUp";
import Dashboard from "./dashboard";

function App() {
  const [user, setUser] = useState(null);
  const [isLoginView, setIsLoginView] = useState(true);

  const handleSignUp = (userData) => {
    // In a real app, you would send this to your backend
    // For now, we'll just log them in directly
    setUser({ username: userData.username, role: userData.role });
  };

  return (
    <div>
      <div className="header">
        <h1>Election Monitoring System</h1>
      </div>
      <div className="container">
        {!user ? (
          isLoginView ? (
            <Login 
              onLogin={setUser} 
              switchToSignUp={() => setIsLoginView(false)} 
            />
          ) : (
            <SignUp 
              onSignUp={handleSignUp} 
              switchToLogin={() => setIsLoginView(true)} 
            />
          )
        ) : (
          <Dashboard user={user} logout={() => setUser(null)} />
        )}
      </div>
    </div>
  );
}
export default App;
