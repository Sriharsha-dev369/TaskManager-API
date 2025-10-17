
const express = require("express")
const router = express.Router()

const { registration, login } = require("../controller/authController")

router.post("/register", registration)
router.post("/login", login)

module.exports = router
