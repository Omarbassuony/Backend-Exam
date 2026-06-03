class ApiError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.isOperational = true;

        Error.captureStackTrace(this, this.constructor);
    }
}

class BadRequestException extends ApiError {
    constructor(message = 'Bad Request') {
        super(400, message);
    }
}

class UnauthorizedException extends ApiError {
    constructor(message = 'Unauthorized') {
        super(401, message);
    }
}

class ForbiddenException extends ApiError {
    constructor(message = 'Forbidden') {
        super(403, message);
    }
}

class NotFoundException extends ApiError {
    constructor(message = 'Not Found') {
        super(404, message);
    }
}

module.exports = {
    ApiError,
    BadRequestException,
    UnauthorizedException,
    ForbiddenException,
    NotFoundException
};
