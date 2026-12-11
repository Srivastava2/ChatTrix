const router = require('express').Router();
const authMiddleware = require('./../middlewares/authMiddleware');
const Chat = require('./../models/chat');
const Message = require('./../models/message');

router.post('/new-message', authMiddleware, async (req, res) => {
    try {
        // Store message
        const newMessage = new Message(req.body);
        const savedMessage = await newMessage.save();

        // Update the last message in chat collection and increment unread count
        await Chat.findByIdAndUpdate(req.body.chatId, {
            lastMessage: savedMessage._id,
            $inc: { unreadMessageCount: 1 }
        });

        const populatedMessage = await Message.findById(savedMessage._id)
            .populate('sender', 'firstname lastname email profilepic');

        res.status(201).send({
            message: 'Message sent successfully',
            success: true,
            data: populatedMessage || savedMessage
        });

    } catch (error) {
        res.status(400).send({
            message: error.message,
            success: false
        });
    }
});

router.get('/get-all-messages/:chatId', authMiddleware, async (req, res) => {
    try {
        const targetChatId = req.params.chatId || req.params.chatid;
        const allMessages = await Message.find({ chatId: targetChatId })
            .populate('sender', 'firstname lastname email profilepic')
            .sort({ createdAt: 1 });

        res.send({
            message: 'Messages fetched successfully',
            success: true,
            data: allMessages
        });
    } catch (error) {
        res.status(400).send({
            message: error.message,
            success: false
        });
    }
});

module.exports = router;
