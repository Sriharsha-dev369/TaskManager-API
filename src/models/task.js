
const mongoose = require("mongoose")

const taskschema = new mongoose.Schema({
    title: String,
    description: String,
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    deadline: { type: Date, validate: { validator: (date) => date > new Date() }, message: "deadline must be in future" },
    status: { type: String, enum: ['todo', 'in-progress', 'done', 'overdue'], default: 'todo' },
    isDeleted: { type: Boolean, default: false },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    }
})

taskschema.pre("save", (next) => {
    if (this.deadline && new Date(this.deadline) < new Date() && this.status !== 'done') {
        this.status = 'overdue'
    }
    next()
})

const Task = mongoose.model("Task", taskschema)

module.exports = Task
