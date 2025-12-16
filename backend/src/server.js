require("dotenv").config();
const http = require("http");
const { Server } = require("socket.io");
const app = require("./app");
const connectDB = require("./config/db");

connectDB();

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

require("./socket/socket")(io);

server.listen(5000, () => console.log("Server running"));
