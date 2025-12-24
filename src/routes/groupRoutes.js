const express = require("express");
const { body, validationResult } = require("express-validator");
const Group = require("../models/Group");

const router = express.Router();

router.post("/",
[
  body("name").notEmpty().withMessage("Group name required"),
  body("createdBy").notEmpty(),
  body("members").isArray({min:1})
],
async(req,res)=>{
  const errors = validationResult(req);
  if(!errors.isEmpty()){
    return res.status(400).json(errors.array());
  }

  const { name, createdBy, members } = req.body;
  if(!members.includes(createdBy)) members.push(createdBy);

  const group = await Group.create({name,createdBy,members});
  res.send(group);
});

router.get("/user/:userId", async(req,res)=>{
  const groups = await Group.find({ members:req.params.userId });
  res.send(groups);
});

module.exports = router;



