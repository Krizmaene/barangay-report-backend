const router = require("express").Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const controller = require("../controllers/reportController");

// resident
router.post("/", auth, role("resident"), controller.createReport);
router.get("/me", auth, role("resident"), controller.getMyReports);

// admin
router.get("/", auth, role("admin"), controller.getAllReports);
router.patch("/:id/status", auth, role("admin"), controller.updateReportStatus);

module.exports = router;