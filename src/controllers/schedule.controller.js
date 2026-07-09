const scheduleModel = require("../models/schedule");
const busModel = require("../models/busmodel");
const routeModel = require("../models/route");
const generateSeats = require("../utils/generateSeats");

async function addSchedule(req, res) {
  const {
    bus,
    route,
    departureTime,
    arrivalTime,
    fare,
  } = req.body;

  if (!bus || !route || !departureTime || !arrivalTime || !fare) {
    return res.status(400).json({
      message: "All fields are required",
    });
  }

  const busData = await busModel.findById(bus);

  if (!busData) {
    return res.status(404).json({
      message: "Bus not found",
    });
  }


  const routeData = await routeModel.findById(route);

  if (!routeData) {
    return res.status(404).json({
      message: "Route not found",
    });
  }


  const schedule = await scheduleModel.create({
    bus,
    route,
    departureTime,
    arrivalTime,
    fare,
    availableSeats: busData.totalSeats,
    seats: generateSeats(busData.totalSeats),
  });

  return res.status(201).json({
    message: "Schedule created successfully",
    schedule,
  });
}
async function getAllSchedules(req,res){
     const schedules=await scheduleModel.find().populate("bus").populate("route")
     return res.status(200).json({
      message:"All schedules are",
      schedule,
      count:schedules.length
     })
}
module.exports = {
  addSchedule,
  getAllSchedules,
};
