const mongoose=require('mongoose')
const busSchema=new mongoose.Schema({
  busNumber:{
    type:String,
    unique:true,
    required:true,
    trim:true,
  },
  busName:{
    type:String,
    required:true,
    trim:true,
  },
  totalSeats:{
    type:Number,
    required:true,
    min:1,
    immutable:true
  },
  isActive:{
      type:Boolean,
      default:true
  }
},{timestamps:true})

const busModel=mongoose.model('bus',busSchema)
module.exports=busModel