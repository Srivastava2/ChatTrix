const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    try {
        if (!req.headers.authorization) {
            return res.status(401).send({
                message: 'No authorization header provided',
                success: false
            });
        }
        const token = req.headers.authorization.split(' ')[1];
        if (!token) {
            return res.status(401).send({
                message: 'Bearer token missing',
                success: false
            });
        }

        const decodedToken = jwt.verify(token, process.env.SECRET_KEY || 'chat-trix-server');

        // Ensure req.body is defined (especially on GET requests)
        if (!req.body) {
            req.body = {};
        }

        const userId = decodedToken.userId || decodedToken.userid;
        req.body.userId = userId;
        req.userId = userId;

        next();
    } catch (error) {
        res.status(401).send({
            message: error.message,
            success: false
        });
    }
};
