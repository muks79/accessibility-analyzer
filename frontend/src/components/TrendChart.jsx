import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { scoreColor } from "../styles/theme";

export default function TrendChart({ history }) {
  if (!history || history.length < 2) return null;

  const data = history.map((h) => ({
    date: new Date(h.createdAt).toLocaleDateString(undefined, { month: "short", day: "numeric" }),
    score: h.score,
  }));

  const latest = data[data.length - 1].score;

  return (
    <div style={{ marginBottom: 28, paddingBottom: 20, borderBottom: "1px solid #E4E1D6" }}>
      <div
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 11,
          letterSpacing: 1,
          color: "#8A8778",
          textTransform: "uppercase",
          marginBottom: 10,
        }}
      >
        Score trend · {data.length} scans
      </div>
      <ResponsiveContainer width="100%" height={120}>
        <LineChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -24 }}>
          <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#8A8778" }} axisLine={{ stroke: "#E4E1D6" }} tickLine={false} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: "#8A8778" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              border: "1px solid #E4E1D6",
              borderRadius: 4,
            }}
          />
          <Line type="monotone" dataKey="score" stroke={scoreColor(latest)} strokeWidth={2} dot={{ r: 3, fill: scoreColor(latest) }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
