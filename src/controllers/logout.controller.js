const tokenBlackListmodel=require('../models/tokenBlacklist')

async function logout(req,res){
  const token=req.cookies.token || req.headers.authorization?.split(" ")[1]
  if(!token){
    return res.status(401).json({
      message:"Token is not present for blaacklisting"
    })
  }
  const isExists=await tokenBlackListmodel.findOne({token})

  if(!isExists){
     await tokenBlackListmodel.create({token});
  }
  res.clearCookie("token")

  return res.status(200).json({
    message:"Logout succesful"
  })


}
module.exports=logout