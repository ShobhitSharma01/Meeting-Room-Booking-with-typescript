import { EntitySchema } from "typeorm";
import { Booking } from "./Booking";


  export interface Employee {
  id: number;          
   name: string;
   position: string;    
  join_Date: Date;
  email:string
  bookings: Booking[];
  password:string
}

export const EmployeeEntity = new EntitySchema<Employee>({
  name: "Employee",
   tableName: "employee",
  columns: {
    id: {
         primary: true,
      generated: true,
         type: "int",
    },
       name: {
         type: "varchar",
      nullable: false,
    },
       position: {
      type: "varchar",
    },
        join_Date: {
      type: "timestamp",
         nullable: false,
    },
    email:{
      type:'varchar',
      nullable:false
    },
    password:{
      type:'varchar',
      nullable:false
    }
  },
  relations: {
    bookings: {
         type: "one-to-many",
      target: "Booking",
         inverseSide: "employee",
       cascade: true,
    },
  },
});
