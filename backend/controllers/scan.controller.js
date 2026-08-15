// backend/controllers/scan.controller.js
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
      user: req.userId, // NEW — comes from auth middleware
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
  const scans = await Scan.find({ user: req.userId }) // NEW — only this user's scans
    .sort({ createdAt: -1 })
    .select("url score status createdAt");
  res.json(scans);
};

exports.getScan = async (req, res) => {
  const scan = await Scan.findOne({ _id: req.params.id, user: req.userId }); // NEW
  if (!scan) return res.status(404).json({ message: "Not found" });
  res.json(scan);
};
