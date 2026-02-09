const router = require("express").Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const controller = require("../controllers/analyticsController");

router.get("/", auth, role("admin"), controller.getStats);

module.exports = router;