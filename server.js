import express from "express";
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";

dotenv.config()

const app = express();

const PORT = process.env.PORT

const server = http.createServer(app);

const io = new Server(server)

app.use(express.static("public"))

io.on("connection", (socket) => {
    console.log("user", socket.id)
})

server.listen(PORT, () => {
    console.log(`Server is listening on ${PORT}`)
});
