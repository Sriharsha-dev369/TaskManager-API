require("dotenv").config({ path: "auth.env" })

const http = require("http")
const socketio = require("socket.io")
const express = require("express")
const app = express()

const server = http.createServer(app)
const io = socketio(server)

// SSR
const path = require("path")
app.set("view engine","ejs")
app.set("view",path.resolve("./view"))


// middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))


// importing routes
const authorization = require("./routes/authRoutes")
const tasks = require("./routes/taskRoutes") 
const staticRoutes = require("./routes/staticroutes")

// routes
app.use("/api/auth", authorization)
app.use("/api/tasks",tasks)
app.use("/api",staticRoutes)


// db connection
const { connectdb } = require("./config/db")
connectdb()


//websocket connection handler
io.on('connection', (socket) => {
  console.log('New client connected');

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  })
})


const PORT = process.env.PORT || 8000
server.listen(PORT, () => {
    console.log("server is listening at port 8000")
})