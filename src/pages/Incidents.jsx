import { useEffect, useMemo, useState } from "react";

export default function Incidents() {
  const [message, setMessage] = useState("");
  const [images, setImages] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("token");
  const ITEMS_PER_PAGE = 5;

  /* ---------------- Handlers (UNCHANGED) ---------------- */

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async () => {
    if (!message.trim()) {
      setError("Message is required");
      return;
    }

    try {
      setError("");
      setSuccess("");

      const formData = new FormData();
      formData.append("message", message);
      images.forEach((img) => formData.append("images", img));

      const res = await fetch("http://localhost:3000/api/incidents", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message);
      }

      setMessage("");
      setImages([]);
      setSuccess("Incident reported successfully");
      fetchIncidents();
    } catch (err) {
      setError(err.message);
    }
  };

  const fetchIncidents = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/incidents", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setIncidents(data);
    } catch (err) {
      console.error(err);
    }
  };

  const downloadPDF = async (id, code) => {
    try {
      const res = await fetch(
        `http://localhost:3000/api/incidents/${id}/report-pdf`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (!res.ok) throw new Error("PDF download failed");

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `${code}.pdf`;
      a.click();

      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert(err.message);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  /* ---------------- Search & Pagination (UNCHANGED) ---------------- */

  const filteredIncidents = useMemo(() => {
    return incidents.filter((i) =>
      `${i.incident_code} ${i.message} ${i.reported_by || ""}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [incidents, search]);

  const totalPages = Math.ceil(filteredIncidents.length / ITEMS_PER_PAGE);
  const paginatedIncidents = filteredIncidents.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  /* ---------------- UI ---------------- */

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Incident Management</h1>
      <p style={styles.subtitle}>Security Incident Reporting & Tracking</p>

      {/* -------- Report Incident -------- */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Report New Incident</h3>

        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success}</div>}

        <textarea
          placeholder="Describe the incident in detail..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={styles.textarea}
        />

        <input type="file" multiple onChange={handleImageChange} />

        <button style={styles.primaryBtn} onClick={handleSubmit}>
          Submit Incident
        </button>
      </div>

      {/* -------- Search -------- */}
      <div style={styles.searchBox}>
        <input
          placeholder="Search by incident code, message, or reporter"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          style={styles.searchInput}
        />
      </div>

      {/* -------- Incident List -------- */}
      {paginatedIncidents.map((i) => (
        <div key={i.id} style={styles.incidentCard}>
          <div>
            <div style={styles.incidentHeader}>
              <span style={styles.code}>{i.incident_code}</span>
              <span style={styles.date}>
                {new Date(i.created_at).toLocaleString()}
              </span>
            </div>

            <p style={styles.message}>{i.message}</p>

            <small style={styles.meta}>
              Reported by <b>{i.reported_by}</b>
            </small>
          </div>

          <button
            style={styles.pdfBtn}
            onClick={() => downloadPDF(i.id, i.incident_code)}
          >
            Download PDF
          </button>
        </div>
      ))}

      {/* -------- Pagination -------- */}
      {totalPages > 1 && (
        <div style={styles.pagination}>
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </button>

          <span>
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- Styles (PROFESSIONAL) ---------------- */

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f6f8",
    padding: "30px 20px",
    fontFamily: "Inter, Segoe UI, sans-serif",
  },
  title: {
    textAlign: "center",
    marginBottom: 4,
    color: "#0f172a",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 30,
    color: "#64748b",
    fontSize: 14,
  },
  card: {
    maxWidth: 900,
    margin: "0 auto 30px",
    background: "#ffffff",
    padding: 24,
    borderRadius: 10,
    boxShadow: "0 10px 25px rgba(0,0,0,.08)",
  },
  cardTitle: {
    marginBottom: 14,
    color: "#1e293b",
  },
  textarea: {
    width: "100%",
    height: 110,
    padding: 12,
    marginBottom: 12,
    borderRadius: 6,
    border: "1px solid #cbd5e1",
    fontSize: 14,
  },
  primaryBtn: {
    marginTop: 10,
    background: "#2563eb",
    color: "#fff",
    padding: "10px 20px",
    borderRadius: 6,
    border: "none",
    cursor: "pointer",
    fontSize: 14,
  },
  searchBox: {
    maxWidth: 900,
    margin: "0 auto 20px",
  },
  searchInput: {
    width: "100%",
    padding: 12,
    borderRadius: 6,
    border: "1px solid #cbd5e1",
  },
  incidentCard: {
    maxWidth: 900,
    margin: "0 auto 12px",
    background: "#ffffff",
    padding: 18,
    borderRadius: 10,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,.06)",
  },
  incidentHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  code: {
    fontWeight: 600,
    color: "#1e40af",
  },
  date: {
    fontSize: 12,
    color: "#64748b",
  },
  message: {
    margin: "6px 0",
    color: "#334155",
  },
  meta: {
    fontSize: 12,
    color: "#64748b",
  },
  pdfBtn: {
    border: "1px solid #2563eb",
    color: "#2563eb",
    background: "transparent",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  pagination: {
    display: "flex",
    justifyContent: "center",
    gap: 16,
    marginTop: 25,
  },
  error: {
    background: "#fee2e2",
    color: "#b91c1c",
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
    fontSize: 13,
  },
  success: {
    background: "#dcfce7",
    color: "#166534",
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
    fontSize: 13,
  },
};


