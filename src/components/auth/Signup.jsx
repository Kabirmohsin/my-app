import React, { useState } from 'react';
import './Signup.css'; // Optional: for styling (if using external CSS)

const Signup = () => {
  const [Email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true)
    localStorage.setItem("user", Email);
    setTimeout(() => {
        window.location.href = "/career";
        setLoading(false);
      }, 1000);
      
  };

  return (
    <div className="login-container">
      <h2>Login to AI</h2>
      
      <input
        type="text"
        placeholder="Enter Your Email"
        value={Email}
        onChange={(e) => setEmail(e.target.value)}
      />
      
      <button onClick={handleLogin}>{
        loading ? "Wait..." : "Login"}</button>

      <hr style={{ margin: '20px 0' }} />
    </div>
  );
};

export default Signup;
