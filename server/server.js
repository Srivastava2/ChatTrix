const dotenv = require('dotenv');
dotenv.config({ path: './config.env' });

const http = require('http');
const { Server } = require('socket.io');

const dbconfig = require('./config/dbConfig');
const app = require('./app');

const port = process.env.PORT_NUMBER || 3000;

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
});

// Map of userId -> Set of socketIds (to support multiple tabs/devices for a user)
const onlineUsers = new Map();

io.on('connection', (socket) => {
    // When user identifies themselves online
    socket.on('user-online', (userId) => {
        if (!userId) return;
        socket.userId = userId.toString();
        if (!onlineUsers.has(socket.userId)) {
            onlineUsers.set(socket.userId, new Set());
        }
        onlineUsers.get(socket.userId).add(socket.id);
        io.emit('online-users', Array.from(onlineUsers.keys()));
    });

    // Request active online users
    socket.on('get-online-users', () => {
        socket.emit('online-users', Array.from(onlineUsers.keys()));
    });

    // Join room for a specific chat
    socket.on('join-room', (chatId) => {
        if (chatId) {
            socket.join(chatId.toString());
        }
    });

    // Leave room
    socket.on('leave-room', (chatId) => {
        if (chatId) {
            socket.leave(chatId.toString());
        }
    });

    // Real-time message broadcast
    socket.on('send-message', (data) => {
        if (data && data.chatId) {
            io.to(data.chatId.toString()).emit('receive-message', data);
        }
    });

    // Typing indicators
    socket.on('typing', ({ chatId, userId, userName }) => {
        if (chatId) {
            socket.to(chatId.toString()).emit('user-typing', { chatId, userId, userName });
        }
    });

    socket.on('stop-typing', ({ chatId, userId }) => {
        if (chatId) {
            socket.to(chatId.toString()).emit('user-stop-typing', { chatId, userId });
        }
    });

    // Disconnect handling
    socket.on('disconnect', () => {
        if (socket.userId && onlineUsers.has(socket.userId)) {
            const userSockets = onlineUsers.get(socket.userId);
            userSockets.delete(socket.id);
            if (userSockets.size === 0) {
                onlineUsers.delete(socket.userId);
            }
            io.emit('online-users', Array.from(onlineUsers.keys()));
        }
    });
});

dbconfig.once('open', () => {
    console.log('Database is ready');

    server.listen(port, () => {
        console.log('Listening to request on PORT: ' + port);
    });
});
