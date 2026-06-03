const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../../database/models/User.model');
const { BadRequestException, UnauthorizedException } = require('../../utils/ApiError');

const register = async (userData) => {
    const { fullName, email, password } = userData;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        throw new BadRequestException('Email already exists');
    }

    if (password.length < 8) {
        throw new BadRequestException('Password must be at least 8 characters');
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
        fullName,
        email,
        password: hashedPassword
    });

    return {
        _id: user._id,
        fullName: user.fullName,
        email: user.email
    };
};

const login = async (email, password) => {
    const user = await User.findOne({ email });
    if (!user) {
        throw new UnauthorizedException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new UnauthorizedException('Invalid credentials');
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: '30d'
    });

    return {
        message: 'Login Success',
        token
    };
};

module.exports = {
    register,
    login
};
