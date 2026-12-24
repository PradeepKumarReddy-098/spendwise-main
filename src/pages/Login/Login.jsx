import { useState, useContext } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { findUserByEmail } from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import { useToggle } from "../../hooks/useToggle";
import "./Login.css";

function Login() {
  const { saveUser, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [value, toggle] = useToggle();

  if (user) {
    return <Navigate to="/dashboard" />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (email.trim() === "" || password === "") {
      setError("Please enter you email and password");
      return;
    }
    if (password.length < 8) {
      setError("Then password length should be 8 characters");
      return;
    }
    setIsLoggingIn(true);
    try {
      const data = await findUserByEmail(email);
      if (!data) {
        setError("user details not found");
        return;
      }
      saveUser(data);
      navigate("/dashboard");
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoggingIn(false);
    }
  }

  return (
    <div className="login-page">
      <div className="card login-card">
        <h1 className="login-logo">SpendWise</h1>
        <p className="login-subtitle">Log in to see your expenses.</p>

        <form onSubmit={handleSubmit} noValidate>
          {error && <p className="form-alert">{error}</p>}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              className="input"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type={value ? "text" : "password"}
              className="input"
              placeholder="********"
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            <label className="login-show-password">
              <input
                type="checkbox"
                checked={value}
                onChange={() => toggle()}
              />
              Show password
            </label>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={isLoggingIn}
          >
            {isLoggingIn ? "Logging in..." : "Log in"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
