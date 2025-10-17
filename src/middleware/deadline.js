

async function deadlineValidation(req, res, next) {
    if (new Date(req.body.deadline) < new Date()) {
        res.status(400).json({ error: "deadline must be in future" })
    }
    next()
}

module.exports = { deadlineValidation }