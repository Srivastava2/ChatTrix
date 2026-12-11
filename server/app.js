const express = require('express');
const cors = require('cors');
const app = express();

const authRouter = require('./controllers/authController');
const userRouter = require('./controllers/userController');
const chatRouter = require('./controllers/chatController');
const messageRouter = require('./controllers/messageController');

app.use(cors({
    origin: '*',
    credentials: true
}));

app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/chat', chatRouter);
app.use('/api/message', messageRouter);

// Root health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', app: 'Chattrix API Server', timestamp: new Date() });
});

module.exports = app;
