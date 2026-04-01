const express = require("express");
const router = express.Router();
const controller = require("../controllers/user.controller");
const { requireAuth } = require("../middleware/auth");

router.get("/", controller.getAll);
router.post("/signin", controller.signIn);
router.post("/", controller.add);
router.get("/:id", controller.getById);
router.put("/:id", requireAuth, controller.update);
router.delete("/:id", requireAuth, controller.remove);

module.exports = router;
