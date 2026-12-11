const expenseServices = require("../services/expenseService")
const { generateCategory } = require("../services/aiService");
const logError = require("../utils/errorLogger");
const expenseControllerfun = async (req,res)=>{
    const {title,amount,date,time,description,location} = req.body;
    const category = await generateCategory(title,description);
    console.log("AI generated category:", category);
   const userId = req.user.userId;
   console.log("Request body:", req.body);
console.log("Title from controller:", title);
    try{
    const insertQuery =await expenseServices.insertExpense(title,amount,category,date,time,description,userId,location);
    if(!insertQuery){
       return res.status(404).json({
            message:"insertion failed",
        })
    }
     res.status(201).json({
            message:"Expense inserted",
            insertQuery
        })
}catch(err){
    logError(err,expenseControllerfun)
    return res.status(500).json({
        message: "Internal Server Error"
    });
}

}

module.exports = {
    expenseControllerfun
}