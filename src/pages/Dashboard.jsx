import React from "react";

export default function Dashboard({ onReport, onView, onLogout }) {
  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>DPL Security Dept-Incident Reporting</h1>
        <p style={styles.subtitle}>Select an action</p>

        <button style={styles.primaryBtn} onClick={onReport}>
          Report New Incident
        </button>

        <button style={styles.secondaryBtn} onClick={onView}>
          View Recorded Incidents
        </button>

        <button style={styles.logoutBtn} onClick={onLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f1f5f9",
  },
  card: {
    background: "#ffffff",
    padding: 40,
    borderRadius: 10,
    boxShadow: "0 10px 30px rgba(0,0,0,.1)",
    textAlign: "center",
    width: 400,
  },
  title: {
    marginBottom: 10,
  },
  subtitle: {
    marginBottom: 25,
    color: "#64748b",
  },
  primaryBtn: {
    width: "100%",
    padding: 12,
    marginBottom: 15,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  secondaryBtn: {
    width: "100%",
    padding: 12,
    marginBottom: 15,
    background: "#0f172a",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
  logoutBtn: {
    width: "100%",
    padding: 10,
    background: "#dc2626",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
  },
};
