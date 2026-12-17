import { getToken } from "./authStorage";

const API_BASE = `${process.env.REACT_APP_API_URL}/api/scans`;

function authHeaders() {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function fetchScans() {
  const res = await fetch(API_BASE, { headers: { ...authHeaders() } });
  if (!res.ok) throw new Error("Failed to fetch scans");
  return res.json();
}

export async function fetchScanById(id) {
  const res = await fetch(`${API_BASE}/${id}`, { headers: { ...authHeaders() } });
  if (!res.ok) throw new Error("Failed to fetch scan");
  return res.json();
}

export async function createScan(url) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify({ url }),
  });
  if (!res.ok) throw new Error("Failed to run scan");
  return res.json();
}

export async function fetchHistoryForUrl(url) {
  const res = await fetch(`${API_BASE}/history?url=${encodeURIComponent(url)}`, {
    headers: { ...authHeaders() },
  });
  if (!res.ok) throw new Error("Failed to fetch history");
  return res.json();
}
