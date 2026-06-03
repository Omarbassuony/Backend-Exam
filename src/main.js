require('dotenv').config();
const express = require('express');
const connectDB = require('./database/dbConnection');
const appController = require('./app.controller');
const globalErrorMiddleware = require('./middlewares/error.middleware');
const { NotFoundException } = require('./utils/ApiError');

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect to Database
connectDB();

// Mount Routes
app.use('/api', appController);

// Handle undefined routes
app.use('*', (req, res, next) => {
    next(new NotFoundException(`Cannot find ${req.originalUrl} on this server`));
});

// Global Error Handler
app.use(globalErrorMiddleware);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
