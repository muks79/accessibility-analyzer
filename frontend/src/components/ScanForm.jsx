import { useState } from "react";

export default function ScanForm({ onScan, loading }) {
  const [url, setUrl] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (url.trim()) onScan(url.trim());
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: 10, marginBottom: 32 }}>
      <input
        type="url"
        required
        placeholder="https://your-site.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{
          flex: 1,
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 14,
          padding: "12px 14px",
          border: "1px solid #C9C6B8",
          borderRadius: 4,
          background: "#FDFCF9",
          outline: "none",
        }}
      />
      <button
        type="submit"
        disabled={loading}
        style={{
          fontFamily: "'Archivo', sans-serif",
          fontWeight: 600,
          fontSize: 14,
          padding: "0 22px",
          border: "none",
          borderRadius: 4,
          background: "#1B4B43",
          color: "#F4F2EA",
          cursor: loading ? "default" : "pointer",
          opacity: loading ? 0.6 : 1,
        }}
      >
        {loading ? "Scanning…" : "Run scan"}
      </button>
    </form>
  );
}
