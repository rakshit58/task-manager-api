const express = require("express");

const authenticate = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
  getAllUsers,
  getAllTasks,
  deleteAnyTask,
} = require("../controllers/admin.controller.js");

const router = express.Router();

router.use(authenticate);
router.use(authorize("admin"));

router.get("/users", getAllUsers);
router.get("/tasks", getAllTasks);
router.delete("/tasks/:id", deleteAnyTask);

module.exports = router;