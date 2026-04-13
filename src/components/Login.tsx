import React, { useState } from "react";
import { useUser } from "../context/UserContext";
import { useNavigate, Navigate } from "react-router-dom";

export const Login = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const { handleLogin, isLoggedIn, currentUser } = useUser();
  const navigate = useNavigate();


  if (isLoggedIn && currentUser) {
    return <Navigate to={`/user/${currentUser.username}`} replace />;
  }
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && email.trim()) {
      handleLogin(username, email);
      navigate(`/user/${username}`);
    }
  };

  return (
    <section className="login-page">
      <div className="login-page__intro">
        <h1>Welcome Back</h1>
        <p>Sign in to access your personal dashboard</p>
      </div>

      <form className="login-card" onSubmit={handleSubmit}>
        <label className="form-field">
          <span className="form-field__label">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M12 12a3 3 0 100-6 3 3 0 000 6zm-5 8a5 5 0 0110 0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Username
          </span>
          <input
            type="text"
            placeholder="Enter your username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>

        <label className="form-field">
          <span className="form-field__label">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M4 6h16v12H4zM4 7l8 6 8-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Email
          </span>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <button
          className="login-card__submit"
          type="submit"
          disabled={!username.trim() || !email.trim()}>
          <span>Sign In</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M5 12h14M13 6l6 6-6 6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </form>
    </section>
  );
};
