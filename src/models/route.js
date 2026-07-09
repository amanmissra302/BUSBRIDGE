const mongoose=require('mongoose')
const routeSchema=new mongoose.Schema({
    source:{
      type:String,
      required:true,
      trim:true
    },
    destination:{
      type:String,
      required:true,
      trim:true
    },
    isActive:{
      type:Boolean,
      default:true
    }
},{timestamps:true})

routeSchema.index({source:1,destination:1},{unique:true})

const routeModel=mongoose.model('route',routeSchema)
module.exports=routeModel