const { createClient } = require("redis");

const client = createClient({
  url: process.env.REDIS_URL,
});

client.on("connect", () => {
  console.log("Redis is connecting...");
});

client.on("ready", () => {
  console.log("Redis connected successfully");
});

client.on("error", (err) => {
  console.log("Redis Error:", err.message);
});

async function connectRedis() {
  await client.connect();
}

module.exports = {
  client,
  connectRedis,
};