const router = require("express").Router();
const auth = require("../middleware/auth");
const controller = require("../controllers/authController");

router.post("/login", controller.login);
router.post("/change-password", auth, controller.changePassword);

module.exports = router;