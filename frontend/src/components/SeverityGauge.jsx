import { IMPACT_ORDER, IMPACT_COLORS, groupByImpact } from "../styles/theme";

export default function SeverityGauge({ violations }) {
  const groups = groupByImpact(violations);
  const total = violations.length || 1;

  return (
    <div style={{ marginBottom: 28 }}>
      <div style={{ display: "flex", height: 10, borderRadius: 2, overflow: "hidden", marginBottom: 10 }}>
        {IMPACT_ORDER.map((impact) => {
          const count = groups[impact].length;
          if (count === 0) return null;
          return (
            <div
              key={impact}
              style={{ width: `${(count / total) * 100}%`, background: IMPACT_COLORS[impact] }}
              title={`${impact}: ${count}`}
            />
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        {IMPACT_ORDER.map((impact) => (
          <div key={impact} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 8, height: 8, background: IMPACT_COLORS[impact], display: "inline-block" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#5C5A52" }}>
              {impact} · {groups[impact].length}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
