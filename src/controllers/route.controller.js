const routeModel=require('../models/route')

async function addRoute(req,res){
    const {source,destination}=req.body
    if (!source || !destination) {
    return res.status(400).json({
        message: "All fields are required"
    });
}
    const isExists=await routeModel.findOne({source,destination})
    if(isExists){
      return res.status(400).json({
        message:"Route already exists"
      })
    }
    const route=await routeModel.create({
      source,
      destination
    })
    return res.status(201).json({
      message:"Route is added succesfully",
      route, 
    })

}
async function getAllRoute(req,res){
      
  const routes=await routeModel.find({isActive:true});
   return res.status(200).json({
       message:"All routes are",
       count:routes.length,
       routes,
   })

  
}
async function getRouteById(req,res){
  const isExists=await routeModel.findById(req.params.id)
    if(!isExists){
      return res.status(404).json({
        message:"Route doesn't exists"
      })
    }
    return res.status(200).json({
      message:"Route fetched succesfully",
      route:isExists,
    })
}
module.exports={
  addRoute,
  getAllRoute,
  getRouteById
}