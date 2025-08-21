import { Router } from "express";
import { bookRoom, updateBooking, deleteBooking } from "../controllers/bookingController";

const bookingRouter = Router();

bookingRouter.post("/", bookRoom);          
bookingRouter.put("/", updateBooking);      
bookingRouter.delete("/", deleteBooking);  

export default bookingRouter;
