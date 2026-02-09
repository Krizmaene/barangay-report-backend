const router = require("express").Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const controller = require("../controllers/adminUserController");

router.post("/users", auth, role("admin"), controller.createResident);

module.exports = router;