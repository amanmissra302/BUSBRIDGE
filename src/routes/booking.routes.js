const express=require('express')
const authMiddleware = require('../middlewares/auth.middleware')
const bookingControllers=require('../controllers/booking.controller')
const router=express.Router()
router.post("/",authMiddleware,bookingControllers.createBooking)
router.get("/mybookings",authMiddleware,bookingControllers.getMyBooking)
router.post("/cancel/:id",authMiddleware,bookingControllers.cancelMyBooking)
module.exports=router