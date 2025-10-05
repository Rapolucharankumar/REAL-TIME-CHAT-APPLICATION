const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// Store connected users
const users = new Map();

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Handle user joining
  socket.on('user-join', (username) => {
    users.set(socket.id, {
      id: socket.id,
      username: username,
      joinTime: new Date()
    });
    
    // Notify all clients about new user
    socket.broadcast.emit('user-joined', {
      id: socket.id,
      username: username,
      message: `${username} joined the chat`
    });
    
    // Send current users list to the new user
    socket.emit('users-list', Array.from(users.values()));
    
    // Send updated users list to all clients
    io.emit('users-updated', Array.from(users.values()));
    
    console.log(`${username} joined the chat`);
  });

  // Handle chat messages
  socket.on('chat-message', (data) => {
    const user = users.get(socket.id);
    if (user) {
      const messageData = {
        id: socket.id,
        username: user.username,
        message: data.message,
        timestamp: new Date()
      };
      
      // Broadcast message to all clients
      io.emit('message', messageData);
      console.log(`Message from ${user.username}: ${data.message}`);
    }
  });

  // Handle typing indicators
  socket.on('typing', (data) => {
    const user = users.get(socket.id);
    if (user) {
      socket.broadcast.emit('user-typing', {
        username: user.username,
        isTyping: data.isTyping
      });
    }
  });

  // Handle user disconnect
  socket.on('disconnect', () => {
    const user = users.get(socket.id);
    if (user) {
      console.log(`${user.username} left the chat`);
      
      // Notify all clients about user leaving
      socket.broadcast.emit('user-left', {
        id: socket.id,
        username: user.username,
        message: `${user.username} left the chat`
      });
      
      // Remove user from users map
      users.delete(socket.id);
      
      // Send updated users list to all clients
      io.emit('users-updated', Array.from(users.values()));
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

