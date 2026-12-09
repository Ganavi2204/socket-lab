
import express from "express";
import http from "node:http";
import { Server } from "socket.io";

const app = express();
app.use(express.static("public"));


const server = http.createServer(app);

const io = new Server(server);


let online = 0;
let totalVisitors = 0;


io.on("connection", (socket) => {

    // TASK 1: Welcome
    online++;
    totalVisitors++;

    console.log(`connected: ${socket.id} (online: ${online})`);

    socket.emit("welcome", {
        message: "Welcome!",
        visitorNumber: totalVisitors
    });


    // TASK 2: Shout
    socket.on("shout", (text) => {
        socket.emit("shouted", text.toUpperCase());
    });


    // TASK 3: Add
    socket.on("add", ({ a, b }) => {

        if (typeof a !== "number" || typeof b !== "number") {
            socket.emit("bad_input", {
                error: "a and b must be numbers"
            });
        } else {
            socket.emit("result", {
                sum: a + b
            });
        }

    });


    // TASK 4: Leaving
    socket.on("disconnect", (reason) => {
        online--;

        console.log(`left: ${socket.id} (${reason}) (online: ${online})`);
    });

});


server.listen(3000, () => {
    console.log("http://localhost:3000");
});
