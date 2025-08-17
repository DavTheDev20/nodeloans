import express from "express";
import { Deal } from "../models/deal.model.js";

export const dealRouter = express.Router();

dealRouter
  // POST: /api/deal
  .post("/", async (req, res) => {
    const {
      body,
    }: {
      body: {
        name: string;
        closingDate: string;
        closingCommitment: number;
        currentCommitment: number;
        fundedCommitment: number;
        unfundedCommitment: number;
        adminAgent: string;
      };
    } = req;

    try {
      const newDeal = await Deal.create({
        name: body.name,
        closingDate: new Date(body.closingDate),
        closingCommitment: body.closingCommitment,
        currentCommitment: body.currentCommitment,
        fundedCommitment: body.fundedCommitment,
        unfundedCommitment: body.unfundedCommitment,
        adminAgent: body.adminAgent,
      });
      await newDeal.save();
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, msg: "Error occured when saving deal", error });
    }
    return res.status(200).json({ success: true });
  })
  // GET: /api/deal
  .get("/", async (req, res) => {
    try {
      const deals = await Deal.findAll();
      return res.status(200).json({ success: true, deals });
    } catch (error) {
      return res.status(500).json({ success: false, error });
    }
  })
  // PUT: /api/deal/:dealId
  .put("/:dealId", async (req, res) => {
    const {
      body,
    }: {
      body: {
        name: string;
        closingDate: string;
        closingCommitment: number;
        currentCommitment: number;
        fundedCommitment: number;
        unfundedCommitment: number;
        adminAgent: string;
      };
    } = req;

    console.log(body);

    try {
      const deal = await Deal.findOne({ where: { id: req.params.dealId } });
      if (deal === null) {
        return res
          .status(400)
          .json({ success: false, msg: "Deal does not exist with this id" });
      }

      deal.set({
        name: body.name,
        closingDate: new Date(body.closingDate),
        closingCommitment: body.closingCommitment,
        currentCommitment: body.currentCommitment,
        fundedCommitment: body.fundedCommitment,
        unfundedCommitment: body.unfundedCommitment,
        adminAgent: body.adminAgent,
      });

      await deal.save();
    } catch (error) {
      return res.status(400).json({ success: false, error });
    }

    return res.status(200).json({ success: true });
  })
  // DELETE: /api/deal/:dealId
  .delete("/:dealId", async (req, res) => {
    const { dealId } = req.params;

    try {
      const deal = await Deal.findOne({ where: { id: dealId } });
      if (deal === null) {
        return res
          .status(400)
          .json({ success: false, error: "No deal exists with this id" });
      }

      await deal.destroy({ force: true });
    } catch (error) {
      return res.status(500).json({ success: false, error });
    }

    return res.status(200).json({ success: true });
  });
