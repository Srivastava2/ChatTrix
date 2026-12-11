const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./../models/user');

router.post('/signup', async (req, res) => {
    try {
        // 1. If user already exists
        const user = await User.findOne({ email: req.body.email.toLowerCase() });

        // 2. If user exists sends an error message 
        if (user) {
            return res.status(400).send({
                message: 'User already exists with this email address',
                success: false
            });
        }

        // 3. Encrypt password
        const hashPassword = await bcrypt.hash(req.body.password, 10);

        // 4. Create new user and save
        const newUser = new User({
            ...req.body,
            email: req.body.email.toLowerCase(),
            password: hashPassword
        });
        await newUser.save();

        res.status(201).send({
            message: 'User created successfully',
            success: true
        });

    } catch (error) {
        res.status(400).send({
            message: error.message,
            success: false
        });
    }
});

router.post('/login', async (req, res) => {
    try {
        // 1. Check if user exists
        const email = req.body.email ? req.body.email.toLowerCase() : '';
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(400).send({
                message: 'User does not exist with this email',
                success: false
            });
        }

        // 2. Check if password is correct
        const isValid = await bcrypt.compare(req.body.password, user.password);
        if (!isValid) {
            return res.status(400).send({
                message: 'Invalid password. Please check your credentials.',
                success: false
            });
        }

        // 3. If user exists and password is correct, assign JWT
        const token = jwt.sign(
            { userId: user._id, userid: user._id },
            process.env.SECRET_KEY || 'chat-trix-server',
            { expiresIn: '7d' }
        );

        res.send({
            message: 'User logged in successfully',
            success: true,
            token: token,
            user: {
                _id: user._id,
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                profilepic: user.profilepic
            }
        });
    } catch (error) {
        res.status(400).send({
            message: error.message,
            success: false
        });
    }
});

module.exports = router;
