export const MOCK_SCAN = {
  _id: "mock1",
  url: "https://example.com",
  score: 62,
  status: "completed",
  createdAt: new Date().toISOString(),
  violations: [
    {
      id: "color-contrast",
      impact: "serious",
      help: "Elements must meet minimum color contrast ratio thresholds",
      helpUrl: "https://dequeuniversity.com/rules/axe/4.7/color-contrast",
      nodes: [{ html: '<button class="cta">Sign up</button>', target: [".cta"] }],
    },
    {
      id: "image-alt",
      impact: "critical",
      help: "Images must have alternate text",
      helpUrl: "https://dequeuniversity.com/rules/axe/4.7/image-alt",
      nodes: [{ html: '<img src="/hero.jpg">', target: ["img.hero"] }],
    },
    {
      id: "label",
      impact: "critical",
      help: "Form elements must have labels",
      helpUrl: "https://dequeuniversity.com/rules/axe/4.7/label",
      nodes: [{ html: '<input type="email">', target: ["input[type=email]"] }],
    },
    {
      id: "region",
      impact: "moderate",
      help: "All page content should be contained by landmarks",
      helpUrl: "https://dequeuniversity.com/rules/axe/4.7/region",
      nodes: [{ html: "<footer>...</footer>", target: ["footer"] }],
    },
    {
      id: "landmark-one-main",
      impact: "minor",
      help: "Document should have one main landmark",
      helpUrl: "https://dequeuniversity.com/rules/axe/4.7/landmark-one-main",
      nodes: [{ html: "<body>...</body>", target: ["body"] }],
    },
  ],
};

export const MOCK_HISTORY = [
  { _id: "mock1", url: "https://example.com", score: 62, status: "completed", createdAt: new Date().toISOString() },
  { _id: "mock2", url: "https://acme.io/pricing", score: 88, status: "completed", createdAt: new Date(Date.now() - 86400000).toISOString() },
  { _id: "mock3", url: "https://acme.io/checkout", score: 41, status: "completed", createdAt: new Date(Date.now() - 172800000).toISOString() },
];
