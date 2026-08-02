export const IMPACT_ORDER = ["critical", "serious", "moderate", "minor"];

export const IMPACT_COLORS = {
  critical: "#B3261E",
  serious: "#C7631E",
  moderate: "#9A7B0A",
  minor: "#5C6B73",
};

export function scoreColor(score) {
  if (score >= 80) return "#3B6D11";
  if (score >= 50) return "#9A7B0A";
  return "#B3261E";
}

export function groupByImpact(violations) {
  const groups = { critical: [], serious: [], moderate: [], minor: [] };
  violations.forEach((v) => {
    if (groups[v.impact]) groups[v.impact].push(v);
  });
  return groups;
}
