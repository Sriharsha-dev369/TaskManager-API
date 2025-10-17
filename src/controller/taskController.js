
const Task = require("../models/task")
const User = require("../models/user")
const { sendAssignEmail } = require("../utils/sendMail")

//CRUD
async function createTaskByUser(req, res) {
    const userid = req.userId
    const { title, description, priority, deadline } = req.body

    try {
        const task = new Task({
            title,
            description,
            priority,
            deadline,
            createdBy: userid
        })
        await task.save()
        res.status(201).json(task)
    }
    catch (err) {
        res.status(400).json({ error: err.message })
    }
}

async function fetchTaskByUserIdAndQuery(req, res) {
    const { status, priority } = req.query
    const filter = { createdBy: req.userId, isDeleted: false }

    if (status) filter.status = status
    if (priority) filter.priority = priority

    try {
        const tasks = await Task.find(filter).populate("createdBy")
        if (!tasks) return res.status(404).json({ error: "task not found" })

        res.status(200).json(tasks)
    }
    catch (err) {
        res.status(400).json({ error: err.message })
    }
}

async function updateTaskById(req, res) {
    const id = req.params.id
    const jwtId = req.userId

    const updates = req.body
    try {
        const task = await Task.findById(id)
        if (!task) return res.status(404).json({ error: "task not found" })

        if (task.createdBy.toString() !== jwtId) return res.status(403).json({ error: "unauthorized" })

        const updatedTask = await Task.findByIdAndUpdate(id, updates, { new: true })
        res.status(200).json(updatedTask)
    }
    catch (error) {
        res.status(500).json({ error: error.message })
    }
}

async function deleteTaskById(req, res) {
    const id = req.params.id
    const jwtId = req.userId

    try {
        const task = await Task.findById(id)
        if (!task) return res.status(404).json({ error: "task not found" })

        if (task.createdBy.toString() !== jwtId) return res.status(403).json({ error: "unauthorized" })

        task.isDeleted = true
        await task.save()
        // await Task.findByIdAndUpdate(id, { isDeleted: true })
        res.status(200).json({ message: "deleted successfully" })
    }
    catch (error) {
        res.status(500).json({ error: error.message })
    }
}

//Team collab
async function assignTaskByOwner(req, res) {
    const taskId = req.params.id
    const assignTo = req.body.assignedTo
    if (!assignTo) {
        return res.status(400).json({ error: "assignedTo is required in body" })
    }

    try {
        const user = await User.findById(assignTo.toString())
        if (!user) return res.status(404).json({ error: "no user found" })

        const assignedTask = await Task.findByIdAndUpdate(taskId, { assignedTo: assignTo }, { new: true })
        if (!assignedTask) {
            return res.status(404).json({ error: "Task not found" });
        }

        sendAssignEmail(user.email, assignedTask)

        res.status(200).json({ assignedTask, message: "task assigned successfuly" })
    }
    catch (error) {
        res.status(500).json({ error: error.message })
    }
}

async function fetchAssignedTask(req, res) {
    const { status, priority } = req.query
    const filter = { assignedTo: req.userId, isDeleted: false }

    if (status) filter.status = status
    if (priority) filter.priority = priority

    try {
        const tasksAssigned = await Task.find(filter)
        if (!tasksAssigned) return res.status(404).json({ error: "task not found" })
        res.status(200).json(tasksAssigned)
    }
    catch (err) {
        res.status(400).json({ error: err.message })
    }
}

async function taskUnassignement(req, res) {
    const taskId = req.params.id

    try {
        const task = await Task.findById(taskId)
        if (!task) return res.status(404).json({ error: "Task not found" })

        task.assignedTo = null
        await task.save()

        res.status(200).json({ assignedTask, message: "task unassigned successfuly" })
    }
    catch (error) {
        res.status(500).json({ error: error.message })
    }
}

//smart functions for tasks 
async function updateTaskDeadline(req, res) {
    const deadline = req.body.deadline
    const taskId = req.params.id
    if (!taskId) res.status(404).json({ error: "task not found" })

    try {
        const updatedTask = await Task.findByIdAndUpdate(taskId, { deadline: deadline }, { new: true })
        res.status(200).json(updatedTask)
    }
    catch (error) {
        res.status(500).json({ error: error.message })
    }
}

async function updatePriority(req, res) {
    const { priority } = req.body
    const task = await Task.findByIdAndUpdate(
        req.params.id,
        { priority },
        { new: true } // Return the updated task
    )
    res.json(task);
}

module.exports = { createTaskByUser, fetchTaskByUserIdAndQuery, updateTaskById, deleteTaskById, assignTaskByOwner, fetchAssignedTask, taskUnassignement, updateTaskDeadline ,updatePriority}
