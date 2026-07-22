import express from "express";
import { Facility } from "../models/facility.model.js";

export const facilityRouter = express.Router();

facilityRouter
  .post("/", async (req, res) => {
    const {
      body,
    }: {
      body: {
        name: string;
        closingCommitment: number;
        currentCommitment: number;
        fundedCommitment: number;
        unfundedCommitment: number;
        index: string;
        spread: number;
        dayCount: string;
        dealId: number;
      };
    } = req;

    try {
      const newFacility = await Facility.create({
        name: body.name,
        closingCommitment: body.closingCommitment,
        currentCommitment: body.currentCommitment,
        fundedCommitment: body.fundedCommitment,
        unfundedCommitment: body.unfundedCommitment,
        index: body.index,
        spread: body.spread,
        dayCount: body.dayCount,
        DealId: body.dealId,
      });
      newFacility.save();
    } catch (error) {
      return res.status(500).json({ success: false, error });
    }

    return res.status(200).json({ success: true });
  })

  .get("/", async (req, res) => {
    let facilities = [];
    try {
      facilities = await Facility.findAll();
    } catch (error) {
      return res.status(500).json({ success: false, error });
    }

    return res.status(200).json({ success: true, facilities });
  });
