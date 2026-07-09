const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema(
  {
    bus: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "bus",
      required: true,
    },

    route: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "route",
      required: true,
    },

    departureTime: {
      type: Date,
      required: true,
    },

    arrivalTime: {
      type: Date,
      required: true,
    },

    fare: {
      type: Number,
      required: true,
      min: 1,
    },

    availableSeats: {
      type: Number,
      required: true,
      min: 0,
    },

    status: {
      type: String,
      enum: ["ACTIVE", "CANCELLED"],
      default: "ACTIVE",
    },

    seats: [
      {
        seatNumber: {
          type: String,
          required: true,
        },

        status: {
          type: String,
          enum: ["AVAILABLE", "BOOKED"],
          default: "AVAILABLE",
        },
      },
    ],
  },
  {
    timestamps: true,
  }
);

const scheduleModel = mongoose.model("schedule", scheduleSchema);

module.exports = scheduleModel;