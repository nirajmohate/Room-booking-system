const Booking = require("../models/Booking");

exports.checkAvailability = async (roomId, startDate, endDate) => {

  const overlapping = await Booking.findOne({
    roomId,
    $or: [
      {
        startDate: { $lte: endDate },
        endDate: { $gte: startDate }
      }
    ]
  });

  return !overlapping;
};