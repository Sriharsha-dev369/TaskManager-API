
const express = require("express")
const router = express.Router()

const { createTaskByUser, fetchTaskByUserIdAndQuery, updateTaskById, deleteTaskById, assignTaskByOwner, fetchAssignedTask, taskUnassignement, updateTaskDeadline, updatePriority } = require("../controller/taskController")
const { authentication, ownerAuthForAssignOrAuthAssignedUser } = require("../middleware/auth")
const { deadlineValidation } = require("../middleware/deadline")

//CRUD
router.post("/", authentication, createTaskByUser)
router.get("/", authentication, fetchTaskByUserIdAndQuery)
router.patch("/:id", authentication, updateTaskById)
router.delete("/:id", authentication, deleteTaskById)

//team collabration 
router.patch("/:id/assign", authentication, ownerAuthForAssignOrAuthAssignedUser, assignTaskByOwner)
router.get("/assigned", authentication, fetchAssignedTask)
router.patch(":id/unassign", authentication, ownerAuthForAssignOrAuthAssignedUser, taskUnassignement)

//prioritization , deadlines and status workflow
router.patch("/:id/priority", authentication, updatePriority)
router.patch("/:id/deadline", authentication, deadlineValidation, updateTaskDeadline)
router.patch("/:id/status", authentication,)

module.exports = router

