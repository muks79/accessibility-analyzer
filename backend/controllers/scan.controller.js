const puppeteer = require("puppeteer");
const { AxePuppeteer } = require("@axe-core/puppeteer");
const Scan = require("../models/Scan");

const IMPACT_WEIGHTS = { critical: 10, serious: 6, moderate: 3, minor: 1 };

function computeScore(violations) {
  const penalty = violations.reduce((sum, v) => {
    const weight = IMPACT_WEIGHTS[v.impact] || 1;
    return sum + weight * v.nodes.length;
  }, 0);
  return Math.max(0, Math.round(100 - penalty));
}

exports.runScan = async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ message: "URL is required" });

  let browser;
  try {
    browser = await puppeteer.launch({
      headless: "new",
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle2", timeout: 30000 });

    const results = await new AxePuppeteer(page).analyze();
    const score = computeScore(results.violations);

    const scan = await Scan.create({
      user: req.userId,
      url,
      violations: results.violations,
      score,
      status: "completed",
    });

    res.status(201).json(scan);
  } catch (err) {
    const failedScan = await Scan.create({
      user: req.userId,
      url,
      status: "failed",
      error: err.message,
    });
    res.status(500).json(failedScan);
  } finally {
    if (browser) await browser.close();
  }
};

exports.listScans = async (req, res) => {
  const scans = await Scan.find({ user: req.userId })
    .sort({ createdAt: -1 })
    .select("url score status createdAt");
  res.json(scans);
};

exports.getScan = async (req, res) => {
  const scan = await Scan.findOne({ _id: req.params.id, user: req.userId });
  if (!scan) return res.status(404).json({ message: "Not found" });
  res.json(scan);
};

// All completed scans for one URL, oldest first (for the trend chart)
exports.getHistoryForUrl = async (req, res) => {
  const { url } = req.query;
  if (!url) return res.status(400).json({ message: "url query param is required" });

  const scans = await Scan.find({ user: req.userId, url, status: "completed" })
    .sort({ createdAt: 1 })
    .select("score createdAt");

  res.json(scans);
};
