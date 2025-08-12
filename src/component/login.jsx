import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../services/service.js';
import axios from 'axios';

const loginWrapperStyle = {
  display: 'flex',
  width: '90%',
  maxWidth: 900,
  height: 500,
  borderRadius: 20,
  overflow: 'hidden',
  boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
  backdropFilter: 'blur(10px)',
  margin: '60px auto',
  background: 'rgba(0,0,0,0.01)'
};

const loginFormStyle = {
  flex: 1,
  background: 'rgba(255,255,255,0.15)',
  backdropFilter: 'blur(10px)',
  padding: 40,
  color: '#fff',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
};

const inputStyle = {
  background: 'rgba(255,255,255,0.3)',
  border: 'none',
  padding: 12,
  borderRadius: 10,
  marginBottom: 20,
  color: 'black',
  fontSize: 16,
};

const buttonStyle = {
  backgroundColor: '#00b4d8',
  border: 'none',
  padding: 12,
  borderRadius: 10,
  fontWeight: 'bold',
  color: 'white',
  fontSize: 16,
  transition: 'background 0.3s ease',
  cursor: 'pointer',
  minWidth: 90,
  marginLeft:'10px'
};

const welcomePanelStyle = {
  flex: 1,
  background: 'rgba(255,255,255,0.1)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 26,
  color: '#fff',
  padding: 20,
  textAlign: 'center',
  fontWeight: 'bold',
};


const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError("Please enter both username and password.");
      return;
    }
    setError("");
    try {
     const res = await axios.post('http://localhost:3000/acceptAdmin', {
  username,
  password
}, { withCredentials: true });

      // Check backend response
      if (res.data && res.data.success) {
        if (res.data.role === "admin") {
          navigate("/adminDashboard");
        } else if (res.data.role === "user") {
          navigate("/userDashboard");
        } else {
          setError("Unknown user role.");
        }
      } else {
        setError("Invalid username or password.");
      }
    } catch (err) {
      setError("Invalid username or password.");
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(-45deg, #1d3557, #457b9d, #a0d9dbff, #65765fff)',
      backgroundSize: '400% 400%',

      animation: 'gradientBG 10s ease infinite',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      <style>{`
        @keyframes gradientBG {
          0% {background-position: 0% 50%;}
          50% {background-position: 100% 50%;}
          100% {background-position: 0% 50%;}
        }
        @media (max-width: 768px) {
          .login-wrapper { flex-direction: column !important; height: auto !important; }
          .welcome-panel { font-size: 20px !important; padding: 30px !important; }
        }
      `}</style>
      <div className="login-wrapper" style={loginWrapperStyle}>
        {/* Left: Login Form */}
        <div className="login-form" style={loginFormStyle}>
          <h2 style={{marginBottom: 30, fontWeight: 'bold'}}>Login to Library</h2>
          <form onSubmit={handleSubmit} autoComplete="off">
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={username}
              onChange={e => setUsername(e.target.value)}
              style={inputStyle}
              required
            />
           
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={inputStyle}
                required
              />
              
           
            <button type="submit" style={buttonStyle}>Login</button>
            {error && <div className="alert alert-danger mt-2" style={{marginTop: 12, padding: 8, borderRadius: 8, background: 'rgba(255,0,0,0.12)', color: '#fff', fontWeight: 500}}>{error}</div>}
          </form>
        </div>
        {/* Right: Welcome Panel */}
        <div className="welcome-panel" style={welcomePanelStyle}>
          Welcome to our Library, Kishor & Vaishnavi's Project!
        </div>
      </div>
    </div>
  );
};

export default Login;
