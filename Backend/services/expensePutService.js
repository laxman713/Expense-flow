const expense = require("../createTables/expenseTable");
const { generateCategory } = require("../services/aiService");

const expenseServiceFun = async (expenseId, userId, updatedData) => {

    const existingExpense = await expense.findOne({
        where: {
            id: expenseId,
            userId: userId
        }
    });

    if (!existingExpense) {
        return null;
    }

    let category = existingExpense.category;

    const title = updatedData.title ?? existingExpense.Title;
    const description = updatedData.description ?? existingExpense.description;

    // Regenerate category only when title or description changes
    if (
        title !== existingExpense.Title ||
        description !== existingExpense.description
    ) {
        category = await generateCategory(title, description);
    }

    await existingExpense.update({
        Title: title,
        amount: updatedData.amount,
        category: category,
        date: updatedData.date,
        time: updatedData.time,
        description: description,
        location: updatedData.location
    });

    return existingExpense;
};

module.exports = expenseServiceFun;