const mongoose=require('mongoose')
const bookingSchema=new mongoose.Schema({
   user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user",
    required:true
   },
   schedule:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"schedule",
    required:true
   },
   seatNumber:{
    type:String,
    required:true
   },
   amount:{
    type:Number,
    required:true,
    min:1
   },
   status:{
    type:String,
    enum:["CONFIRMED","CANCELLED"],
    default:"CONFIRMED"
   }
},{timestamps:true})

const bookingModel=mongoose.model('booking',bookingSchema)
module.exports=bookingModel