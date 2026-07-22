import * as dotenv from "dotenv";
dotenv.config();

import express from "express";
import morgan from "morgan";
import cors from "cors";
import { testRouter } from "./routes/testRouter.js";
import { sequelize } from "./dbConnect.js";
import { dealRouter } from "./routes/dealRouter.js";
import { facilityRouter } from "./routes/facilityRouter.js";

const app = express();
const PORT = process.env.PORT;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

console.log(process.env);

try {
  await sequelize.authenticate();
  console.log("Connected to DB successfully");

  await sequelize.sync();
} catch (error) {
  console.error("Unable to connect to DB", error);
}

app.use("/api/test", testRouter);
app.use("/api/deal", dealRouter);
app.use("/api/facility", facilityRouter);

app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));
