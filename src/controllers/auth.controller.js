const userModel=require('../models/user')
const jwt=require('jsonwebtoken')
const tokenBlackListmodel=require('../models/tokenBlacklist')
async function register(req,res){
   const {name,email,password}=req.body

   if(!name || !email || !password){
    return res.status(400).json({
      message:"All fields are required"
    })
   }

   const existingUser= await userModel.findOne({email})
    
   if(existingUser){
    return res.status(409).json({
      message:"User already exists"
    })
   }

   const user= await userModel.create({
    name,
    email,
    password
   })

   const token=jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:"7d"})

   res.cookie('token',token,{
    httpOnly:true
   })

   return res.status(201).json({
    message:"User succesfully registered",
    user:{
      id:user._id,
      email:user.email,
      name:user.name
    }
   })


}
async function login(req,res) {
  const {email,password}=req.body
  if(!email || !password){
    return res.status(400).json({
      message:"Email and Passsword are required"
    })
  }
  const user=await userModel.findOne({email})
  if(!user){
    return res.status(401).json({
      message:"Invalid Email or Password"
    })
  }
  const isValidPassword=await user.comparePassword(password)

  if(!isValidPassword){
    return res.status(401).json({
      message:"Invalid Email or password"
    })
  }

  const token=jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:"7d"})
   
  res.cookie("token",token,{
    httpOnly:true,
  })
  return res.status(200).json({
    message:"Login Successful",
    user:{
      id:user._id,
      email:user.email,
      name:user.name
    }
  })


}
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
module.exports={
  register,
  login,
  logout,
}