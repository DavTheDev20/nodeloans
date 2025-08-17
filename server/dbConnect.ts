import { Sequelize } from "sequelize";

export const sequelize = new Sequelize("nodeloansdb", "root", "admindev23d!", {
  host: "localhost",
  dialect: "mysql",
});
