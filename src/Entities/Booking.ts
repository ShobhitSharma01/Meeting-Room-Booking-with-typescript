import { EntitySchema } from "typeorm";
import {Employee} from "./Employee"
import {Room} from "./Room";

export interface Booking {
  id: number;
  employee_id:number
  room_id:number
  start_time: Date;
  end_time: Date;
  created_at: Date;
  employee: Employee;
  room: Room;         
}

export const BookingEntity = new EntitySchema<Booking>({
  name: "Booking",
  tableName: "booking",
  columns: {
    id: {
      primary: true,
      generated: true,
      type: "int",
    },
    employee_id: {
           type: "int",
       },
       room_id:{
        type:"int"
       },
    start_time: {
      type: "timestamp",
      nullable: false,
    },
    end_time: {
      type: "timestamp",
      nullable: false,
    },
    created_at: {
      type: "timestamp",
      createDate: true,
    },
  },
  relations: {
    employee: {
      type: "many-to-one",
      target: "Employee",
      joinColumn: { name: "employee_id" },
      onDelete: "CASCADE",
    },
    room: {
      type: "many-to-one",
      target: "Room",
      joinColumn: { name: "room_id" },
      onDelete: "CASCADE",
    },
  },
});

