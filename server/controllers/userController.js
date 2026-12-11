const router = require('express').Router();
const User = require('./../models/user');
const authMiddleware = require('./../middlewares/authMiddleware');

// GET details of current logged-in user
router.get('/get-logged-user', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.body.userId).select('-password');
        if (!user) {
            return res.status(404).send({
                message: 'User not found',
                success: false
            });
        }
        res.send({
            message: 'User fetched successfully',
            success: true,
            data: user
        });
    } catch (error) {
        res.status(400).send({
            message: error.message,
            success: false
        });
    }
});

// GET all other users
router.get('/get-all-users', authMiddleware, async (req, res) => {
    try {
        const userid = req.body.userId;
        const allUsers = await User.find({ _id: { $ne: userid } })
            .select('-password')
            .sort({ firstname: 1 });

        res.send({
            message: 'All Users fetched successfully',
            success: true,
            data: allUsers
        });
    } catch (error) {
        res.status(400).send({
            message: error.message,
            success: false
        });
    }
});

// Update profile
router.put('/update-profile', authMiddleware, async (req, res) => {
    try {
        const { firstname, lastname, profilepic } = req.body;
        const updatedUser = await User.findByIdAndUpdate(
            req.body.userId,
            { firstname, lastname, profilepic },
            { new: true }
        ).select('-password');

        res.send({
            message: 'Profile updated successfully',
            success: true,
            data: updatedUser
        });
    } catch (error) {
        res.status(400).send({
            message: error.message,
            success: false
        });
    }
});

module.exports = router;
