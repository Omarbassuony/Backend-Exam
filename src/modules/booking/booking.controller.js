const asyncHandler = require('../../utils/asyncHandler');
const bookingService = require('./booking.service');

const createBooking = asyncHandler(async (req, res, next) => {
    const booking = await bookingService.createBooking(req.user._id, req.body);
    res.status(201).json({
        success: true,
        data: booking
    });
});

const getMyBookings = asyncHandler(async (req, res, next) => {
    const bookings = await bookingService.getMyBookings(req.user._id, req.query);
    res.status(200).json({
        success: true,
        count: bookings.length,
        data: bookings
    });
});

const getBookingById = asyncHandler(async (req, res, next) => {
    const booking = await bookingService.getBookingById(req.user._id, req.params.id);
    res.status(200).json({
        success: true,
        data: booking
    });
});

const updateBooking = asyncHandler(async (req, res, next) => {
    const booking = await bookingService.updateBooking(req.user._id, req.params.id, req.body);
    res.status(200).json({
        success: true,
        data: booking
    });
});

const cancelBooking = asyncHandler(async (req, res, next) => {
    const booking = await bookingService.cancelBooking(req.user._id, req.params.id);
    res.status(200).json({
        success: true,
        data: booking
    });
});

module.exports = {
    createBooking,
    getMyBookings,
    getBookingById,
    updateBooking,
    cancelBooking
};
