import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "../entities/User";

export const AppDataSource = new DataSource({
  type: "sqlite",
  database: "database.sqlite",
  synchronize: false, // Requisito: Não utilizar synchronize: true
  logging: false,
  entities: [User],
  migrations: ["src/database/migrations/*.ts"],
  subscribers: [],
});
