const router = require('express').Router();
const authMiddleware = require('./../middlewares/authMiddleware');
const Chat = require('./../models/chat');

// Create new chat or return existing
router.post('/create-new-chat', authMiddleware, async (req, res) => {
    try {
        const { members } = req.body;
        if (members && members.length >= 2) {
            const existingChat = await Chat.findOne({
                members: { $all: members, $size: members.length }
            }).populate('members', '-password').populate('lastMessage');

            if (existingChat) {
                return res.status(200).send({
                    message: 'Chat already exists',
                    success: true,
                    data: existingChat
                });
            }
        }

        const chat = new Chat(req.body);
        const savedChat = await chat.save();
        const populatedChat = await Chat.findById(savedChat._id)
            .populate('members', '-password');

        res.status(201).send({
            message: 'Chat created successfully',
            success: true,
            data: populatedChat
        });
    } catch (error) {
        res.status(400).send({
            message: error.message,
            success: false
        });
    }
});

// Get all chats for current user
router.post('/get-all-chats', authMiddleware, async (req, res) => {
    try {
        const allChats = await Chat.find({ members: { $in: [req.body.userId] } })
            .populate('members', '-password')
            .populate('lastMessage')
            .sort({ updatedAt: -1 });

        res.status(200).send({
            message: 'Chats fetched successfully',
            success: true,
            data: allChats
        });
    } catch (error) {
        res.status(400).send({
            message: error.message,
            success: false
        });
    }
});

// Clear unread count for a chat
router.post('/clear-unread-message', authMiddleware, async (req, res) => {
    try {
        const { chatId } = req.body;
        await Chat.findByIdAndUpdate(chatId, { unreadMessageCount: 0 });
        res.send({
            message: 'Unread messages cleared',
            success: true
        });
    } catch (error) {
        res.status(400).send({
            message: error.message,
            success: false
        });
    }
});

module.exports = router;
