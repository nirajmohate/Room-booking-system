const Booking = require("../models/Booking");
const { checkAvailability } = require("../services/bookingService");

const createBooking = async (req, res) => {
  try {

    const { roomId, startDate, endDate } = req.body;

    const available = await checkAvailability(roomId, startDate, endDate);

    if (!available) {
      return res.status(400).json({
        message: "Room already booked for selected dates"
      });
    }

    const booking = await Booking.create({
      userId: req.user.id,
      roomId,
      startDate,
      endDate
    });

    res.json(booking);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const myBookings = async (req, res) => {
  try {

    const bookings = await Booking.find({
      userId: req.user.id
    }).populate("roomId");

    const formattedBookings = bookings.map(b => ({
      _id: b._id,
      room: b.roomId,
      startDate: b.startDate,
      endDate: b.endDate
    }));

    res.json(formattedBookings);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createBooking, myBookings };