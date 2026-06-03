const express = require('express');
const authController = require('./modules/auth/auth.controller');
const bookingController = require('./modules/booking/booking.controller');
const authMiddleware = require('./middlewares/auth.middleware');

const router = express.Router();

// Auth Routes
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

// Booking Routes
router.route('/bookings')
    .post(authMiddleware, bookingController.createBooking)
    .get(authMiddleware, bookingController.getMyBookings);

router.route('/bookings/:id')
    .get(authMiddleware, bookingController.getBookingById)
    .put(authMiddleware, bookingController.updateBooking)
    .delete(authMiddleware, bookingController.cancelBooking);

module.exports = router;
