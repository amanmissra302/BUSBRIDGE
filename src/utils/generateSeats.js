function generateSeats(totalSeats){
  const seats=[]
  for(let indx=1;indx<=totalSeats;indx++){
    seats.push({seatNumber:`A${indx}`,status:"AVAILABLE"})
  }
  return seats;
}
module.exports=generateSeats