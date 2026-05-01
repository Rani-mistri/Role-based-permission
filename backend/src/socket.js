const { Server } = require("socket.io");

function initSocket(httpServer, { onClientConnected } = {}) {
  const io = new Server(httpServer, {
    path: "/ws",
    cors: { origin: "*" },
  });

  const userSockets = new Map();

  io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId || null;
    if (userId) {
      if (!userSockets.has(userId)) userSockets.set(userId, new Set());
      userSockets.get(userId).add(socket.id);
    }

    socket.emit("connected", { userId });
    onClientConnected?.({ socket, userId });

    socket.on("ping", () => socket.emit("pong", Date.now()));

    socket.on("disconnect", () => {
      if (userId && userSockets.has(userId)) {
        userSockets.get(userId).delete(socket.id);
        if (!userSockets.get(userId).size) userSockets.delete(userId);
      }
    });
  });

  function broadcast(event, data) {
    io.emit(event, data);
  }

function emitToUsers(userIds, event, data) {
  if (!userIds || userIds.length === 0) return; 

  userIds.forEach((uid) => {
    const sids = userSockets.get(uid); 
    if (sids) {
      sids.forEach((sid) => {
        io.to(sid).emit(event, data); 
      });
    }
  });
}


  return { broadcast, emitToUsers };
}
module.exports = {
  initSocket,
};
