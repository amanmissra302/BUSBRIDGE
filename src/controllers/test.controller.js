const {client}=require('../config/redis')

async function setRedis(req,res){
  const result=await client.set("name","Aman")
  res.json({
    message:result
  })
}

async function getRedis(req,res){
  const result=await client.get("name")
  res.json({
    message:result
  })
}

async function deleteRedis(req,res){
  const result= await client.del("name")
  res.json({
    deleted:result
  })
}

module.exports={
  getRedis,
  setRedis,
  deleteRedis
}