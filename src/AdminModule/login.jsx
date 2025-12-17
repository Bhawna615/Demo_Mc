import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./login.css";

const LoginPage = ({ setAdminName }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      const response = await axios.post(
        "http://localhost/MC_Hamirpur/admin_login.php",
        { username, email, password },
        { 
          headers: { "Content-Type": "application/json" }, 
          withCredentials: true 
        }
      );

      if (response.data.status === "success") {
        setMsg("✅ Login Successful");

        // store admin name in localStorage
        localStorage.setItem("adminName", username);
        if (setAdminName) setAdminName(username);

        // navigate to dashboard
        navigate("/admin/dashboard");
      } else {
        setMsg("❌ " + (response.data.message || "Invalid Credentials"));
      }
    } catch (err) {
      console.error(err);
      setMsg("❌ Server Error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Admin Login</h2>

        {msg && (
          <p className={`message ${msg.includes("✅") ? "success" : "error"}`}>
            {msg}
          </p>
        )}

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            <i className="fa fa-sign-in-alt"></i> Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
