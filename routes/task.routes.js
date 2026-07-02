const express = require("express");
const { body } = require("express-validator");
const validate = require("../middleware/validationMiddleware");

const authenticate = require("../middleware/authMiddleware");

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/task.controller.js");

const router = express.Router();

router.use(authenticate);

/**
 * @swagger
 * /api/v1/tasks:
 *   post:
 *     summary: Create a task
 *     security:
 *       - bearerAuth: []
 *     tags: [Tasks]
 *     responses:
 *       201:
 *         description: Task created
 */
router.post(
  "/",
  [
    body("title")
      .notEmpty()
      .withMessage("Title is required"),
  ],
  validate,
  createTask
);

/**
 * @swagger
 * /api/v1/tasks:
 *   get:
 *     summary: Get all tasks
 *     security:
 *       - bearerAuth: []
 *     tags: [Tasks]
 *     responses:
 *       200:
 *         description: List of tasks
 */
router.get("/", getTasks);

router.get("/:id", getTaskById);

router.put("/:id", updateTask);

router.delete("/:id", deleteTask);

module.exports = router;