const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
    },
});

app.get("/", (req, res) => {
    res.send("Real-Time Dashboard Backend Running");
});

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    const interval = setInterval(() => {
        const liveData = {
            revenue: Math.floor(Math.random() * 50000),
            users: Math.floor(Math.random() * 5000),
            transactions: Math.floor(Math.random() * 1000),
            timestamp: new Date(),
        };

        socket.emit("dashboard-data", liveData);
    }, 3000);

    socket.on("disconnect", () => {
        console.log("User disconnected");

        clearInterval(interval);
    });
});

server.listen(5000, () => {
    console.log("Server running on port 5000");
});