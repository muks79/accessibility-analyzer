import { useState, useEffect } from "react";
import ScanForm from "../components/ScanForm";
import ScoreDial from "../components/ScoreDial";
import SeverityGauge from "../components/SeverityGauge";
import ViolationRow from "../components/ViolationRow";
import HistoryList from "../components/HistoryList";
import TrendChart from "../components/TrendChart";
import { fetchScans, fetchScanById, createScan, fetchHistoryForUrl } from "../api/scans";
import { MOCK_SCAN, MOCK_HISTORY } from "../api/mockData";

export default function Dashboard({ user, onLogout }) {
  const [scans, setScans] = useState(MOCK_HISTORY);
  const [activeScan, setActiveScan] = useState(MOCK_SCAN);
  const [urlHistory, setUrlHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [usingMock, setUsingMock] = useState(true);

  useEffect(() => {
    fetchScans()
      .then((data) => {
        if (Array.isArray(data)) {
          if (data.length) {
            setScans(data);
            setActiveScan(null);
          }
          setUsingMock(data.length === 0);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!activeScan || usingMock) {
      setUrlHistory([]);
      return;
    }
    fetchHistoryForUrl(activeScan.url)
      .then(setUrlHistory)
      .catch(() => setUrlHistory([]));
  }, [activeScan, usingMock]);

  async function handleScan(url) {
    setLoading(true);
    try {
      const data = await createScan(url);
      setActiveScan(data);
      setUsingMock(false);
      setScans((prev) => [
        { _id: data._id, url: data.url, score: data.score, status: data.status, createdAt: data.createdAt },
        ...prev,
      ]);
    } catch (err) {
      alert("Could not run scan. Check that your backend is running and you're logged in.");
    } finally {
      setLoading(false);
    }
  }

  async function selectScan(id) {
    if (id === "mock1") return setActiveScan(MOCK_SCAN);
    try {
      const data = await fetchScanById(id);
      setActiveScan(data);
    } catch (err) {
      // ignore for now
    }
  }

  return (
    <div style={{ padding: "40px 24px" }}>
      <div style={{ maxWidth: 880, margin: "0 auto" }}>
        <header style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
          <div>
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
              Audit report
            </div>
            <h1 style={{ fontFamily: "'Archivo', sans-serif", fontWeight: 700, fontSize: 28, margin: 0 }}>
              Accessibility scanner
            </h1>
            {usingMock && (
              <p style={{ fontSize: 13, color: "#8A8778", marginTop: 8 }}>
                Showing sample data — run a scan below to see real results.
              </p>
            )}
          </div>

          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 13, color: "#5C5A52", marginBottom: 6 }}>{user?.email}</div>
            <button
              onClick={onLogout}
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12,
                background: "none",
                border: "1px solid #C9C6B8",
                borderRadius: 4,
                padding: "6px 12px",
                cursor: "pointer",
                color: "#5C5A52",
              }}
            >
              Log out
            </button>
          </div>
        </header>

        <ScanForm onScan={handleScan} loading={loading} />

        <div style={{ display: "flex", gap: 32 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            {activeScan && (
              <div style={{ background: "#FDFCF9", border: "1px solid #E4E1D6", borderRadius: 6, padding: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                  <div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, color: "#514F47" }}>
                      {activeScan.url}
                    </div>
                    <div style={{ fontSize: 12, color: "#8A8778", marginTop: 4 }}>
                      {new Date(activeScan.createdAt).toLocaleString()}
                    </div>
                  </div>
                  <ScoreDial score={activeScan.score} />
                </div>

                <TrendChart history={urlHistory} />

                <SeverityGauge violations={activeScan.violations} />

                <div>
                  {activeScan.violations.map((v, i) => (
                    <ViolationRow key={i} violation={v} />
                  ))}
                </div>
              </div>
            )}
            {!activeScan && !usingMock && (
              <div style={{ color: "#8A8778", fontSize: 14, padding: 24 }}>
                Select a scan from the list, or run a new one above.
              </div>
            )}
          </div>

          <div style={{ width: 220, flexShrink: 0 }}>
            <HistoryList scans={scans} onSelect={selectScan} activeId={activeScan?._id} />
          </div>
        </div>
      </div>
    </div>
  );
}
