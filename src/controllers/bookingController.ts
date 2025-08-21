import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Booking, BookingEntity } from "../Entities/Booking";

export const bookRoom = async (req: Request, res: Response) => {
  try {
    const { employee_id, room_id, start_time, end_time } = req.body;
    const bookingRepo = AppDataSource.getRepository(BookingEntity);

    const now = new Date();
    const startTimeObj = new Date(start_time);
    const endTimeObj = new Date(end_time);

    if (isNaN(startTimeObj.getTime()) || isNaN(endTimeObj.getTime())) {
      return res.status(400).json({ message: "Invalid date format" });
    }
    if (startTimeObj <= now) {
      return res.status(400).json({ message: "Start time must be in the future" });
    }
    if (endTimeObj <= startTimeObj) {
      return res.status(400).json({ message: "End time must be after start time" });
    }

    // Check if room is already booked
    const alreadyBooked = await bookingRepo
      .createQueryBuilder("b")
      .where("b.room_id = :room_id", { room_id })
      .andWhere("b.start_time < :end_time", { end_time: endTimeObj })
      .andWhere("b.end_time > :start_time", { start_time: startTimeObj })
      .getOne();

    if (alreadyBooked) {
      return res.status(400).json({ message: "Room is already booked in this time slot" });
    }

    const employeeAlreadyBooked = await bookingRepo
      .createQueryBuilder("b")
      .where("b.employee_id = :employee_id", { employee_id })
      .andWhere("b.start_time < :end_time", { end_time: endTimeObj })
      .andWhere("b.end_time > :start_time", { start_time: startTimeObj })
      .getOne();

    if (employeeAlreadyBooked) {
      return res.status(400).json({
        message: "You already have another booking in this time slot.",
      });
    }

    const newBooking = bookingRepo.create({
      employee_id,
      room_id,
      start_time: startTimeObj,
      end_time: endTimeObj,
    });

    await bookingRepo.save(newBooking);
    return res.status(201).json({ message: "Room booked successfully", newBooking });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
};
export const updateBooking = async (req: Request, res: Response) => {
  try {
    const { booking_id, room_id, start_time, end_time } = req.body;
    const bookingRepo = AppDataSource.getRepository(BookingEntity);

    const existingBooking = await bookingRepo.findOneBy({ id: booking_id });
    if (!existingBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const now = new Date();
    const startTimeObj = new Date(start_time);
    const endTimeObj = new Date(end_time);

    if (isNaN(startTimeObj.getTime()) || isNaN(endTimeObj.getTime())) {
      return res.status(400).json({ message: "Invalid date format" });
    }
    if (startTimeObj <= now) {
      return res.status(400).json({ message: "Start time must be in the future" });
    }
    if (endTimeObj <= startTimeObj) {
      return res.status(400).json({ message: "End time must be after start time" });
    }

    const alreadyBooked = await bookingRepo
      .createQueryBuilder("b")
      .where("b.room_id = :room_id", { room_id })
      .andWhere("b.id != :booking_id", { booking_id })
      .andWhere("b.start_time < :end_time", { end_time: endTimeObj })
      .andWhere("b.end_time > :start_time", { start_time: startTimeObj })
      .getOne();

    if (alreadyBooked) {
      return res.status(400).json({ message: "Room is already booked in this time slot" });
    }

     existingBooking.room_id = room_id;
     existingBooking.start_time = startTimeObj;
    existingBooking.end_time = endTimeObj;

      await bookingRepo.save(existingBooking);
      return res.status(200).json({ message: "Booking updated successfully", booking: existingBooking });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
};

export const deleteBooking = async (req: Request, res: Response) => {
  try {
    const { booking_id } = req.body;
    const bookingRepo = AppDataSource.getRepository(BookingEntity);

    const booking = await bookingRepo.findOne({
      where: { id: booking_id },
      relations: ["employee", "room"],
    });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    await bookingRepo.remove(booking);

    return res.json({
      message: `Room "${booking.room.name}" previously booked by "${booking.employee.name}" has been deallocated.`,
    });
  } catch (error: any) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error", error: error.message });
  }
};
