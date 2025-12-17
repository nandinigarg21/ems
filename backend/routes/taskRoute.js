const express = require("express");
const router = express.Router();

const taskController = require("../controller/taskController");
const auth = require("../middleware/auth"); // ✅ default export
const { isAdminOrManager, isEmployee } = require("../middleware/role"); // ✅ named exports

router.post("/create", auth, isAdminOrManager, taskController.createTask);
router.get("/employee/:userId", auth, taskController.getTaskByEmployee);
router.put("/:taskId/status", auth, isEmployee, taskController.updateTaskStatus);

module.exports = router;
