const express = require("express");
const router = express.Router();
const { runScan, listScans, getScan, getHistoryForUrl } = require("../controllers/scan.controller");
const requireAuth = require("../middleware/auth.middleware");

router.use(requireAuth);

router.post("/", runScan);
router.get("/", listScans);
router.get("/history", getHistoryForUrl); // must come BEFORE /:id
router.get("/:id", getScan);

module.exports = router;
