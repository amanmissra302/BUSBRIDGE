require("dotenv").config()
const app=require('./src/app')
const connectToDB = require("./src/config/db")
const { connectRedis } = require("./src/config/redis");
const port=5000 || process.env.PORT
async function startServer() {
  try {
    await connectToDB();
    await connectRedis();

    app.listen(port, () => {
      console.log(`Server is started on port ${port}`);
    });
  } catch (err) {
    console.log(err);
  }
}

startServer();