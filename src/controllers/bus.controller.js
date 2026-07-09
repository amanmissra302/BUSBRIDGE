const busModel=require('../models/busmodel')
async function addBus(req,res){
  const {busNumber,busName,totalSeats}=req.body
  if (!busNumber || !busName || !totalSeats) {
    return res.status(400).json({
        message: "All fields are required"
    });
}
  const isExists=await busModel.findOne({busNumber})
  if(isExists){
    return res.status(409).json({
      message:"Bus already exists"
    })
  }
  const bus=await busModel.create({
    busName,
    busNumber,
    totalSeats
  })

  return res.status(201).json({
    message:"Bus added sucessfully",
    bus:bus,
  })
} 

async function getAllBus(req,res){
    const buses=await busModel.find({isActive:true})
    return res.status(200).json({
      message:"All buses fetched",
      buses,
      count:buses.length,
    })
}
async function getBusById(req, res) {
    const { id } = req.params;

    const bus = await busModel.findById(id);

    if (!bus) {
        return res.status(404).json({
            message: "No bus found with the provided id"
        });
    }

    return res.status(200).json({
        message: "Bus fetched successfully",
        bus
    });
}

module.exports={
  getAllBus,
  getBusById,
  addBus,
}