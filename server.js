const express = require("express");
const WebSocket = require("ws");
const path = require("path");
const { randomUUID } = require("crypto");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));
app.use("/", (req, res) => res.sendFile("/index.html"));

const server = require("http").createServer(app);

const wss = new WebSocket.Server({ server: server });

const randRange = (max) => Math.floor(Math.random() * max);

const handleSendMessage = (ws, message) => {
  wss.clients.forEach((client) => {
    if (client !== ws && client.readyState === WebSocket.OPEN) {
      client.send(`${ws.username}: ${message}`);
    }
  });
};

const setUsername = (ws, username) => {
  wss.clients.forEach((client) => {
    if (client === ws) {
      console.log("user found");
      client.username = username;
    }
  });
};

wss.on("connection", function connection(ws) {
  ws.username = `randomUser${randRange(10000000)}`;
  ws.send(`You are now connected as: ${ws.username}`);

  ws.on("message", function message(msg, isBinary) {
    const req = JSON.parse(msg);

    switch (req.type) {
      case "message":
        handleSendMessage(ws, req.body);
        break;
      case "username":
        setUsername(ws, req.body);
        break;
      case "join":
        handleJoinRoom(ws, req.body);
        break;
    }
  });
});

server.listen(PORT, () => {
  console.log(`App is listening on port ${PORT}`);
});
