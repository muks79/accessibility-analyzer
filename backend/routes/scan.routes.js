// backend/routes/scan.routes.js
const express = require("express");
const router = express.Router();
const {
  runScan,
  listScans,
  getScan,
} = require("../controllers/scan.controller");
const requireAuth = require("../middleware/auth.middleware");

router.use(requireAuth); // every route below this needs a valid token

router.post("/", runScan);
router.get("/", listScans);
router.get("/:id", getScan);

module.exports = router;
