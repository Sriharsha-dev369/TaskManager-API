const jwt = require("jsonwebtoken")
const Task = require("../models/task")

async function authentication(req, res, next) {
    const authHeader = req.headers.authorization

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        res.status(401).json({ error: "no token!" })
    }

    const token = authHeader.split(" ")[1]

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.userId = decoded.id
        next()
    }
    catch (err) {
        res.status(401).json({ error: err.message })
    }
}

async function ownerAuthForAssignOrAuthAssignedUser(req, res, next) {
    const taskId = req.params.id
    const ownerId = req.userId
    const assignedUserId = req.userId

    try {
        const task = await Task.findById(taskId)
        if (!task) return res.status(404).json({ error: "task not found" })

        if (task.assignedTo.toString() !== assignedUserId && task.createdBy.toString() !== ownerId) return res.status(403).json({ error: "forbidden" })
        next()
    }
    catch (err) {
        res.status(500).json({ error: err.message })
    }
}


module.exports = { authentication, ownerAuthForAssignOrAuthAssignedUser }
