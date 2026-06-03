const jwt = require('jsonwebtoken');
const { UnauthorizedException } = require('../utils/ApiError');
const asyncHandler = require('../utils/asyncHandler');
const User = require('../database/models/User.model');

const authMiddleware = asyncHandler(async (req, res, next) => {
    let token;
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return next(new UnauthorizedException('Unauthorized'));
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);
        
        if (!user) {
            return next(new UnauthorizedException('Unauthorized'));
        }

        req.user = user;
        next();
    } catch (err) {
        return next(new UnauthorizedException('Unauthorized'));
    }
});

module.exports = authMiddleware;
