const Balance = require("../models/Balance");

async function updateBalance(from,to,amount){
  const direct = await Balance.findOne({fromUser:from,toUser:to});

  if(direct){
    direct.amount += amount;
    if(direct.amount <= 0) await direct.deleteOne();
    else await direct.save();
    return;
  }

  const reverse = await Balance.findOne({fromUser:to,toUser:from});

  if(reverse){
    if(reverse.amount > amount){
      reverse.amount -= amount;
      await reverse.save();
    } 
    else if(reverse.amount < amount){
      await reverse.deleteOne();
      await Balance.create({fromUser:from,toUser:to,amount:amount-reverse.amount});
    } 
    else await reverse.deleteOne();
    return;
  }

  await Balance.create({fromUser:from,toUser:to,amount});
}

module.exports = { updateBalance };
