const asyncHandler = require('../../utils/asyncHandler');
const authService = require('./auth.service');

const register = asyncHandler(async (req, res, next) => {
    const user = await authService.register(req.body);
    res.status(201).json({
        success: true,
        data: user
    });
});

const login = asyncHandler(async (req, res, next) => {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    res.status(200).json(result);
});

module.exports = {
    register,
    login
};
