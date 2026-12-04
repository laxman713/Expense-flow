const getPremiumStatus = require("../services/cashfreePaymentService");
const logError = require("../utils/errorLogger");


const paymentStatusController = async (req,res) =>{
    const userId = req.user.userId
    try{
    const isPremium = await getPremiumStatus(userId);
  
    res.status(200).json({
        messaage:"User found",
        isPremium:isPremium
    })
}catch(err){
    console.log(err);
    logError(err,paymentStatusController)
    res.status(500).json({
            message: "Unable to fetch premium status"
        });
}
}
module.exports = paymentStatusController;