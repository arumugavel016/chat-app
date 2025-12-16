const Message = require("../models/Message");
const User = require("../models/User");

const onlineUsers = new Map(); // username -> socketId

module.exports = (io) => {

  io.on("connection", (socket) => {

    socket.on("join", async (username) => {
      onlineUsers.set(username, socket.id);

      await User.findOneAndUpdate(
        { username },
        { isOnline: true, lastSeen: null },
        { upsert: true }
      );

      // Deliver offline messages
      const messages = await Message.find({
        receiver: username,
        status: "SENT"
      });

      messages.forEach(msg => {
        socket.emit("message", msg);
        msg.status = "DELIVERED";
        msg.save();
      });

      io.emit("online-users", [...onlineUsers.keys()]);
    });

    socket.on("send-message", async (data) => {
      const msg = await Message.create(data);

      const receiverSocket = onlineUsers.get(data.receiver);
      if (receiverSocket) {
        io.to(receiverSocket).emit("message", msg);
        msg.status = "DELIVERED";
        await msg.save();
      }
    });

    socket.on("disconnect", async () => {
      for (let [user, id] of onlineUsers) {
        if (id === socket.id) {
          onlineUsers.delete(user);
          await User.findOneAndUpdate(
            { username: user },
            { isOnline: false, lastSeen: new Date() }
          );
        }
      }
      io.emit("online-users", [...onlineUsers.keys()]);
    });

  });
};
