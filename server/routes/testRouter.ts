import express from "express";

export const testRouter = express.Router();

// Test API Route
// ROUTE = /api/test/deals
testRouter.get("/deals", (req, res) => {
  const testDeal = {
    name: "Virgin Group Limited",
    closingCommitment: 200_000_000,
    currentCommitment: 200_000_000,
    funded: 100_000_000,
    unfunded: 100_000_000,
    closingDate: new Date("2025-08-15"),
    lenders: [
      {
        name: "Citi Bank Investments",
        share: 25_000_000,
        proRataShare: 0.125,
      },
      {
        name: "Barclays Investment Management",
        share: 42_000_000,
        proRataShare: 0.21,
      },
    ],
  };

  res.json({
    deals: [testDeal],
  });
});
