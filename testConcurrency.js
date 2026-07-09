const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2YTQ3NWQxYTQ3Mjk3M2QzN2JkNWI1ZjciLCJpYXQiOjE3ODM1ODU3MDAsImV4cCI6MTc4NDE5MDUwMH0.7GDJB4VOt1EMhq1Qc_hgQ-UPeJMK_Uy8z6-k4-VOmnM";

const BODY = {
  scheduleId: "6a48bee740d39657e12b08c1",
  seatNumber: "A10",
};

async function bookSeat(i) {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/booking/",
      BODY,
      {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      }
    );

    console.log(`Request ${i}:`, res.data.message);
  } catch (err) {
    console.log(
      `Request ${i}:`,
      err.response?.data?.message || err.message
    );
  }
}

async function main() {
  const requests = [];

  for (let i = 1; i <= 10; i++) {
    requests.push(bookSeat(i));
  }

  await Promise.all(requests);

  console.log("Testing Completed");
}

main();