const express = require("express");
const router = express.Router();
const {
  runScan,
  listScans,
  getScan,
} = require("../controllers/scan.controller");

router.post("/", runScan);
router.get("/", listScans);
router.get("/:id", getScan);

module.exports = router;
