const express = require("express");
const Balance = require("../models/Balance");

const router = express.Router();

// Get balance summary for a user
router.get("/:userId", async (req, res) => {
  const userId = req.params.userId;

  const youOwe = await Balance.find({ fromUser: userId });
  const owedToYou = await Balance.find({ toUser: userId });

  res.send({ youOwe, owedToYou });
});

module.exports = router;
