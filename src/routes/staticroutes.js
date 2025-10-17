const express = require("express")
const route = express.Router()

const { authentication } = require("../middleware/auth")
const { profile } = require("../controller/authController")

route.get("/",authentication,profile)

module.exports = route