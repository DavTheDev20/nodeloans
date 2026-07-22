import { Sequelize, DataTypes } from "sequelize";
import { sequelize } from "../dbConnect.js";

export const Facility = sequelize.define(
  "Facility",
  {
    name: DataTypes.STRING,
    closingCommitment: DataTypes.DOUBLE,
    currentCommitment: DataTypes.DOUBLE,
    fundedCommitment: DataTypes.DOUBLE,
    unfundedCommitment: DataTypes.DOUBLE,
    index: DataTypes.STRING,
    spread: DataTypes.FLOAT,
    dayCount: DataTypes.STRING,
  },
  {
    timestamps: true,
  }
);
