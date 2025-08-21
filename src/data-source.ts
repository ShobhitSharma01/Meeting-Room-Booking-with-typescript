import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  password: "password",
  database: "BookManagement",
  synchronize: false, 
  entities: [__dirname + "/Entities/*.ts"],
  migrations: [__dirname + "/migrations/*.ts"],
});
