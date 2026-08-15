import { useState } from "react";
import { registerUser, loginUser } from "../api/auth";
import { saveAuth } from "../api/authStorage";

export default function Auth({ onAuthed }) {
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = mode === "login" ? await loginUser(email, password) : await registerUser(email, password);
      saveAuth(data.token, data.user);
      onAuthed(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ width: 360, background: "#FDFCF9", border: "1px solid #E4E1D6", borderRadius: 6, padding: 32 }}>
        <div
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 12,
            letterSpacing: 1,
            color: "#8A8778",
            textTransform: "uppercase",
            marginBottom: 6,
          }}
        >
          Accessibility scanner
        </div>
        <h1 style={{ fontFamily: "'Archivo', sans-serif", fontWeight: 700, fontSize: 22, margin: "0 0 24px" }}>
          {mode === "login" ? "Log in" : "Create an account"}
        </h1>

        <form onSubmit={handleSubmit}>
          <label style={{ display: "block", fontSize: 12, color: "#5C5A52", marginBottom: 4 }}>Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              fontSize: 14,
              padding: "10px 12px",
              border: "1px solid #C9C6B8",
              borderRadius: 4,
              marginBottom: 16,
              outline: "none",
              boxSizing: "border-box",
            }}
          />

          <label style={{ display: "block", fontSize: 12, color: "#5C5A52", marginBottom: 4 }}>Password</label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              fontSize: 14,
              padding: "10px 12px",
              border: "1px solid #C9C6B8",
              borderRadius: 4,
              marginBottom: 16,
              outline: "none",
              boxSizing: "border-box",
            }}
          />

          {error && (
            <div style={{ fontSize: 13, color: "#B3261E", marginBottom: 16 }}>{error}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              fontFamily: "'Archivo', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              padding: "12px 0",
              border: "none",
              borderRadius: 4,
              background: "#1B4B43",
              color: "#F4F2EA",
              cursor: loading ? "default" : "pointer",
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? "Please wait…" : mode === "login" ? "Log in" : "Sign up"}
          </button>
        </form>

        <div style={{ marginTop: 18, fontSize: 13, color: "#5C5A52", textAlign: "center" }}>
          {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
            style={{ background: "none", border: "none", color: "#1B4B43", fontWeight: 600, cursor: "pointer", padding: 0 }}
          >
            {mode === "login" ? "Sign up" : "Log in"}
          </button>
        </div>
      </div>
    </div>
  );
}
