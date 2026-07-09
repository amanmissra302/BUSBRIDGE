const userModel=require('../models/user')
const jwt=require('jsonwebtoken')
async function authMiddleware(req,res,next){
    const token=req.cookies.token || req.headers.authorization?.split(" ")[1]
    if(!token){
      return res.status(401).json({
        message:"Token is missing"
      })
    }
    try{
     const decoded=jwt.verify(token,process.env.JWT_SECRET)
     const user=await userModel.findOne({_id:decoded.userId}).select("-password")
     if(!user){
    return res.status(401).json({
        message:"User not found"
    })
}
     req.user=user
     next()

    }
    catch(err){
       return res.status(401).json({
        message:"Token not verified"
       })
    }

}
module.exports=authMiddleware