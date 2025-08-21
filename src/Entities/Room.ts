import { EntitySchema } from "typeorm";
import { Booking } from "./Booking";

export interface Room {
  id: number; 
    name: string;        
   bookings: Booking[];
}

export const RoomEntity = new EntitySchema<Room>({
  name: "Room",
      tableName: "room",
    columns: {
    id: {
      primary: true,
        generated: true,
      type: "int",
    },
       name: {
      type: "varchar",
    },
  },
  relations: {
    bookings: {
      type: "one-to-many",
         target: "Booking",   
      inverseSide: "room", 
        cascade: true,
    },
  },
});
