
const User = require("../models/user")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")

async function registration(req, res) {
    try {
        const { name, password } = req.body
        const email = req.body.email.toLowerCase()
        const user = await User.findOne({ email })

        if (user) return res.status(400).json({ message: "email already exists" })

        const hashPassowrd = await bcrypt.hash(password, 7)

        const newUser = await User.create({
            name, email, password: hashPassowrd
        })

        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, { expiresIn: "1d" })

        console.log(token)

        res.status(201).json({ token, user: { id: newUser._id, name, email } })
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
}

async function login(req, res) {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email: email.toLowerCase() })

        if (!user) return res.status(401).render("login", { error: "invalid credentials" })

        const hashedPassword = user.password
        const isMatch = await bcrypt.compare(password, hashedPassword)

        if (!isMatch) return res.status(401).render("login", { error: "invaid credentials" })

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" })

        console.log(token)
        
        res.status(200).json({ message: "login successful", token, user: { id: user._id, name: user.name } })
    }
    catch (error) {
        res.status(500).json({ message: error.message })
    }
}

async function profile(req,res){
    res.status(200).json("profile")
}

module.exports = { registration, login ,profile} 