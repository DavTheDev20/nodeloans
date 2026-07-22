import { Sequelize, DataTypes } from "sequelize";
import { sequelize } from "../dbConnect.js";
import { Facility } from "./facility.model.js";

export const Deal = sequelize.define(
  "Deal",
  {
    name: DataTypes.STRING,
    closingDate: DataTypes.DATE,
    closingCommitment: DataTypes.DOUBLE,
    currentCommitment: DataTypes.DOUBLE,
    fundedCommitment: DataTypes.DOUBLE,
    unfundedCommitment: DataTypes.DOUBLE,
    adminAgent: DataTypes.STRING,
  },
  { timestamps: true }
);

Deal.hasMany(Facility);
Facility.belongsTo(Deal);
