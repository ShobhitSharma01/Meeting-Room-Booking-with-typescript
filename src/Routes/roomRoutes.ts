import { Router } from "express";
import { addRoom,fetchedBookedRoom,fetchedBookedRoombyUser,fetchedRoom } from "../controllers/room";

const roomRouter = Router();

roomRouter.post("/", addRoom);                    
roomRouter.get("/", fetchedRoom);               
roomRouter.get("/booked", fetchedBookedRoom);    
roomRouter.post("/my-bookings", fetchedBookedRoombyUser); 

export default roomRouter;
