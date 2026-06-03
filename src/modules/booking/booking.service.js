const Booking = require('../../database/models/Booking.model');
const { BadRequestException, NotFoundException, ForbiddenException } = require('../../utils/ApiError');

const createBooking = async (userId, bookingData) => {
    const { title, bookingDate } = bookingData;
    
    // Booking date cannot be in the past
    if (new Date(bookingDate) < new Date()) {
        throw new BadRequestException('Booking date cannot be in the past');
    }

    const booking = await Booking.create({
        userId,
        title,
        bookingDate
    });

    return booking;
};

const getMyBookings = async (userId, query) => {
    const { search, sort } = query;
    let filter = { userId };

    if (search) {
        filter.title = { $regex: search, $options: 'i' };
    }

    let queryBuilder = Booking.find(filter);

    if (sort) {
        // Assume sorting by field, e.g., sort=bookingDate or sort=-bookingDate
        queryBuilder = queryBuilder.sort(sort);
    }

    const bookings = await queryBuilder;
    return bookings;
};

const getBookingById = async (userId, bookingId) => {
    const booking = await Booking.findById(bookingId);
    
    if (!booking) {
        throw new NotFoundException('Booking not found');
    }

    if (booking.userId.toString() !== userId.toString()) {
        throw new ForbiddenException('You can only access your own bookings');
    }

    return booking;
};

const updateBooking = async (userId, bookingId, updateData) => {
    const booking = await getBookingById(userId, bookingId);

    if (booking.status === 'cancelled') {
        throw new BadRequestException('Cannot update a cancelled booking');
    }

    // Optional: prevent updating date to past
    if (updateData.bookingDate && new Date(updateData.bookingDate) < new Date()) {
        throw new BadRequestException('Booking date cannot be in the past');
    }

    const updatedBooking = await Booking.findByIdAndUpdate(
        bookingId,
        updateData,
        { new: true, runValidators: true }
    );

    return updatedBooking;
};

const cancelBooking = async (userId, bookingId) => {
    const booking = await getBookingById(userId, bookingId);

    if (booking.status === 'cancelled') {
        throw new BadRequestException('Booking is already cancelled');
    }

    booking.status = 'cancelled';
    await booking.save();

    return booking;
};

module.exports = {
    createBooking,
    getMyBookings,
    getBookingById,
    updateBooking,
    cancelBooking
};
