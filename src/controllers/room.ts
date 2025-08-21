import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Room, RoomEntity } from "../Entities/Room";
import { Booking, BookingEntity } from "../Entities/Booking";



export const addRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    const repo = AppDataSource.getRepository(RoomEntity);
    const room = repo.create(req.body);
    await repo.save(room);
    res.status(201).json(room);
  } catch (error: any) {
    res.status(500).json({ message: "Error adding room", error: error.message });
  }
};

export const fetchedRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    const roomRepo = AppDataSource.getRepository(RoomEntity);
    const rooms = await roomRepo.find();
    res.status(200).json(rooms);
  } catch (err) {
    res.status(500).json({ message: "Error fetching rooms" });
  }
};

export const fetchedBookedRoom = async (req: Request, res: Response): Promise<void> => {
  try {
    const bookingRepo = AppDataSource.getRepository(BookingEntity);
    const bookings = await bookingRepo.find({
      relations: ["room", "employee"],
    });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching booked rooms" });
  }
};
export const fetchedBookedRoombyUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { employeeId } = req.params; 
    const bookingRepo = AppDataSource.getRepository(BookingEntity);
    const bookings = await bookingRepo.find({
      where: { employee: { id: Number(employeeId) } },
      relations: ["room"],
    });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching user bookings" });
  }
};
