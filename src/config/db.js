const mongoose=require('mongoose')

async function connectToDB(){
  try{
    await mongoose.connect(process.env.MONGO_URI,{
      dbName:"busBridge"
    })
    console.log("Database connected")
    
  }
  catch(err){
    console.log("Error in connecting DataBase")
    process.exit(1)
  }
}
module.exports=connectToDB