const { userTable } = require( "../createTables/assosiactions");
const logError = require("../utils/errorLogger");
const getPremiumStatus = async(userId)=>{
    try{

        const user = await userTable.findByPk(userId);
        return user.isPremium;

    }catch(err){
        logError(err, getPremiumStatus);

    }
}

module.exports = getPremiumStatus