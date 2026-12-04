
const axios = require("axios");
const logError = require("../utils/errorLogger");
const generateCategory = async (title,description) => {
    try {
        const prompt = `
            I am building an expense tracker application.

            The expense title is: "${title}"
            and description is :${description}

            Identify the most appropriate expense category.

            Return only one word representing the category.
            Do not provide any explanation or additional text.
        `;

         const response = await axios.post(
           "https://gen.pollinations.ai/v1/chat/completions",
        {
            model:"openai/gpt-5.4-nano",
            messages:[
                {
                role:"user",
                content: prompt
                }
            ]
        },
    {
        headers:{
            Authorization: `Bearer ${process.env.POLLINATIONS_API_KEY}`,
            "Content-Type":"application/json"
        },
        timeout: 15000
    })       

        const category = response.data.choices[0].message.content.trim();       
        return category;

    } catch (err) {
        logError(err, "generateCategory");
        return "Uncategorized";
    }
};

module.exports = { generateCategory };