const bookingModel = require("../models/booking");
const scheduleModel = require("../models/schedule");
const mongoose = require("mongoose");
const { client } = require("../config/redis");

async function createBooking(req, res) {
  const { scheduleId, seatNumber } = req.body;

  if (!scheduleId || !seatNumber) {
    return res.status(400).json({
      message: "Not sufficient information to book seat",
    });
  }
  const schedule = await scheduleModel.findById(scheduleId);

  if (!schedule) {
    return res.status(400).json({
      message: "Schedule doesn't exists",
    });
  }

  const seat = schedule.seats.find((seat) => seat.seatNumber === seatNumber);

  if (!seat) {
    return res.status(404).json({
      message: "Seat not found",
    });
  }

  if (seat.status === "BOOKED") {
    return res.status(400).json({
      message: "Seat is already booked",
    });
  }

  const lockKey = `seat:${scheduleId}:${seatNumber}`;
  const lock = await client.set(lockKey, "LOCKED", {
    NX: true,
    EX: 300,
  });

  if (!lock) {
    return res.status(409).json({
      message:
        "Seat is currently booked by another Customer.Please try after sometime",
    });
  }

  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    seat.status = "BOOKED";
    schedule.availableSeats--;
    await schedule.save({ session });
    const booking = await bookingModel.create(
      [
        {
          user: req.user._id,
          schedule: scheduleId,
          seatNumber: seatNumber,
          amount: schedule.fare,
        },
      ],
      { session },
    );
    await session.commitTransaction();
    return res.status(200).json({
      message: "Seat booked",
      booking,
    });
  } catch (err) {
    await session.abortTransaction();
    return res.status(500).json({
      message: "Your booking is not made due to some server issue",
    });
  } finally {
    await session.endSession();
    await client.del(lockKey);
  }
}
async function getMyBooking(req, res) {
  const bookings = await bookingModel.find({ user: req.user._id });
  return res.status(201).json({
    message: "Your bookings",
    bookings,
  });
}
async function cancelMyBooking(req, res) {
  const booking = await bookingModel.findById(req.params.id);

  if (!booking) {
    return res.status(400).json({
      message: "Booking not found",
    });
  }

  if (booking.user.toString() !== req.user._id.toString()) {
    return res.status(400).json({
      message: "This is not your booking",
    });
  }

  if (booking.status === "CANCELLED") {
    return res.status(409).json({
      message: "Booking already cancelled",
    });
  }

  const session = await mongoose.startSession();
  try {
    session.startTransaction();
    const schedule = await scheduleModel.findById(booking.schedule);
    if (!schedule) {
      return res.status(404).json({
        message: "Schedule not found",
      });
    }
    schedule.availableSeats++;
    const seat = schedule.seats.find(
      (seat) => seat.seatNumber === booking.seatNumber,
    );
    seat.status = "AVAILABLE";

    await schedule.save({ session });
    booking.status = "CANCELLED";
    await booking.save({ session });
    await session.commitTransaction();
  } catch (err) {
    await session.abortTransaction();
    return res.status(500).json({
      message: "Your booking is not cancelled having problem",
    });
  } finally {
    await session.endSession();
  }

  return res.status(200).json({
    message: "Your booking is cancelled",
  });
}
module.exports = {
  createBooking,
  getMyBooking,
  cancelMyBooking,
};
