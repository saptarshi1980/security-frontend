import { useState } from "react";
import React from "react";

export default function ReportIncident({ token, goBack }) {
  const [message, setMessage] = useState("");
  const [images, setImages] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async () => {
    if (!message.trim()) {
      setError("Incident description is required");
      return;
    }

    try {
      setError("");
      setSuccess("");
      setLoading(true);

      const formData = new FormData();
      formData.append("message", message);
      images.forEach((img) => formData.append("images", img));

      const res = await fetch("http://localhost:3000/api/incidents", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to submit incident");
      }

      setMessage("");
      setImages([]);
      setSuccess("Incident reported successfully");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <button onClick={goBack} style={{ marginBottom: 20 }}>
  ← Back to Dashboard
</button>

        <h2 style={styles.title}>Report New Incident</h2>

        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success}</div>}

        <textarea
          placeholder="Describe the incident in detail..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={styles.textarea}
        />

        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageChange}
          style={{ marginBottom: 15 }}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            ...styles.button,
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Submitting..." : "Submit Incident"}
        </button>
      </div>
    </div>
  );
}

/* ---------------- Styles ---------------- */

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f6f8",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    fontFamily: "Inter, Segoe UI, sans-serif",
  },
  card: {
    width: 500,
    background: "#ffffff",
    padding: 30,
    borderRadius: 10,
    boxShadow: "0 10px 25px rgba(0,0,0,.08)",
  },
  title: {
    marginBottom: 20,
    color: "#1e293b",
  },
  textarea: {
    width: "100%",
    height: 120,
    padding: 12,
    borderRadius: 6,
    border: "1px solid #cbd5e1",
    fontSize: 14,
    marginBottom: 15,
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
  success: {
    background: "#dcfce7",
    color: "#166534",
    padding: 10,
    borderRadius: 6,
    marginBottom: 15,
    fontSize: 13,
  },
};
