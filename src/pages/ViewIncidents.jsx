import { useEffect, useMemo, useState } from "react";
import React from "react";
export default function ViewIncidents({ token, goBack }) {
  const [incidents, setIncidents] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const ITEMS_PER_PAGE = 5;

  /* ---------------- Fetch Incidents ---------------- */

  const fetchIncidents = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("http://localhost:3000/api/incidents", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to fetch incidents");
      }

      const data = await res.json();
      setIncidents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIncidents();
  }, []);

  /* ---------------- Search + Pagination ---------------- */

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

  /* ---------------- Download PDF ---------------- */

  const downloadPDF = async (id, code) => {
    try {
      const res = await fetch(
        `http://localhost:3000/api/incidents/${id}/report-pdf`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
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

  /* ---------------- UI ---------------- */

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Recorded Incidents</h2>
      <button onClick={goBack} style={{ marginBottom: 20 }}>
  ← Back to Dashboard
</button>


      {error && <div style={styles.error}>{error}</div>}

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

      {/* -------- Loading -------- */}
      {loading && <p style={{ textAlign: "center" }}>Loading...</p>}

      {/* -------- Incident List -------- */}
      {!loading && paginatedIncidents.length === 0 && (
        <p style={{ textAlign: "center" }}>No incidents found.</p>
      )}

      {paginatedIncidents.map((i) => (
        <div key={i.id} style={styles.card}>
          <div>
            <div style={styles.header}>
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

/* ---------------- Styles ---------------- */

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f6f8",
    padding: "30px 20px",
    fontFamily: "Inter, Segoe UI, sans-serif",
  },
  title: {
    textAlign: "center",
    marginBottom: 25,
    color: "#0f172a",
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
  card: {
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
  header: {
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
    marginBottom: 15,
    fontSize: 13,
    maxWidth: 900,
    margin: "0 auto 15px",
  },
};
