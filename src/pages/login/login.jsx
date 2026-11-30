import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./login.css";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(event) {
        event.preventDefault();

        const users = JSON.parse(localStorage.getItem("users") || "[]");
        const matchingUser = users.find(
            (user) =>
            user.email === email.trim().toLowerCase() &&
            user.password === password
        );

        if (!matchingUser) {
            setMessage("Email or password is incorrect");
            return;
        }

        login({
            name: matchingUser.username,
            email: matchingUser.email,
            contact: matchingUser.contact ?? "",
        });

        navigate("/profile");
        }

  return (
    <div className="login-form">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      {message && <p role="alert">{message}</p>}

      <p>
        Don’t have an account? <Link to="/register">Sign up</Link>
      </p>
    </div>
  );
}