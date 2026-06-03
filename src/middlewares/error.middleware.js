const { ApiError } = require('../utils/ApiError');

const globalErrorMiddleware = (err, req, res, next) => {
    let error = err;

    if (!(error instanceof ApiError)) {
        const statusCode = error.statusCode || error instanceof require('mongoose').Error ? 400 : 500;
        const message = error.message || 'Internal Server Error';
        error = new ApiError(statusCode, message);
    }

    res.status(error.statusCode).json({
        success: false,
        message: error.message
    });
};

module.exports = globalErrorMiddleware;
