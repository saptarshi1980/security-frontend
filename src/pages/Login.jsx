import { useState } from "react";
import { login } from "../api/authApi";
import React from "react";

export default function Login({ onLogin }) {
  const [empCode, setEmpCode] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    try {
      setError("");

      if (!empCode || !password) {
        setError("Employee code and password are required");
        return;
      }

      setLoading(true);

      const result = await login({
        username: empCode,
        password,
      });

      localStorage.setItem("token", result.token);
      onLogin(result.token);

    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>DPL Security Portal</h1>
        <p style={styles.subtitle}>
          Authorized Personnel Only
        </p>

        {error && <div style={styles.error}>{error}</div>}

        <label style={styles.label}>Employee Code</label>
        <input
          type="text"
          value={empCode}
          onChange={(e) => setEmpCode(e.target.value)}
          style={styles.input}
          placeholder="Enter user-id"
        />

        <label style={styles.label}>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          placeholder="Enter password"
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            ...styles.button,
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <div style={styles.footer}>
          © Security Incident Management System
        </div>
      </div>
    </div>
  );
}

/* -------------------- Styles -------------------- */

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Inter, Segoe UI, sans-serif",
  },
  card: {
    width: 360,
    background: "#ffffff",
    padding: "32px 28px",
    borderRadius: 10,
    boxShadow: "0 20px 40px rgba(0,0,0,.35)",
    textAlign: "center",
  },
  title: {
    marginBottom: 6,
    color: "#0f172a",
  },
  subtitle: {
    marginBottom: 25,
    fontSize: 13,
    color: "#64748b",
    letterSpacing: 0.5,
  },
  label: {
    display: "block",
    textAlign: "left",
    marginBottom: 6,
    fontSize: 13,
    remember: "#374151",
  },
  input: {
    width: "100%",
    padding: 10,
    marginBottom: 14,
    borderRadius: 6,
    border: "1px solid #cbd5f5",
    fontSize: 14,
  },
  button: {
    width: "100%",
    padding: 12,
    background: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: 6,
    fontSize: 15,
    cursor: "pointer",
  },
  error: {
    background: "#fee2e2",
    color: "#b91c1c",
    padding: 10,
    borderRadius: 6,
    marginBottom: 15,
    fontSize: 13,
  },
  footer: {
    marginTop: 18,
    fontSize: 11,
    color: "#94a3b8",
  },
};
