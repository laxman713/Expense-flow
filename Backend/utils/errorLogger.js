const fs = require("fs");
const path = require("path");

const errorLogStream = fs.createWriteStream(
    path.join(__dirname, "..", "error.log"),
    {
        flags: "a"
    }
);

errorLogStream.on("error", function (err) {
    console.error("Unable to write error log:", err.code);
});

const logError = (err, location) => {

    const date = new Date().toISOString();

    const logMessage = `
Date: ${date}
Location: ${location}
Error: ${err.name}
Message: ${err.message}
Code: ${err.code || "Unknown"}
Status: ${err.response?.status || "Not available"}
Message: ${err.message}
----------------------------------------
`;

    errorLogStream.write(logMessage);
};

module.exports = logError;