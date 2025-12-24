const express = require("express");
const Expense = require("../models/Expense");
const { updateBalance } = require("../services/balanceService");
const router = express.Router();
const { body, validationResult } = require("express-validator");

router.post("/:groupId/expense", async(req,res)=>{
  const { paidBy, splits, totalAmount } = req.body;

  const expense = await Expense.create({
    groupId:req.params.groupId,
    paidBy,
    totalAmount,
    splits
  });

  for(let s of splits){
    if(s.userId != paidBy){
      await updateBalance(s.userId, paidBy, s.amount);
    }
  }

  res.send(expense);
});

module.exports = router;
