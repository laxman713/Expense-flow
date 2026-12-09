
const express = require('express');
const app = express();
require("dotenv").config();
const path = require('path');
const fs = require('fs');
const cors = require("cors");
const morgan = require("morgan");
const sequelize = require("./model/db-connection");
require("./createTables/UsersTable")
require("./createTables/expenseTable")
require("./createTables/assosiactions")
require("./createTables/orders");
require("./services/emailService");
app.use(morgan("dev"));

const accessLogStream = fs.createWriteStream(
    path.join(__dirname,"access.log"),
    {
        flags: "a"
    }
)

morgan.token("safe-url", function (req) {
    return req.originalUrl.split("?")[0];
});

app.use(morgan(
    ':date[iso] :method :safe-url :status :response-time ms',
    {
        stream: accessLogStream
    }
));



const expenseRoutes = require("./routes/expenseRoute");
const paymentRoutes = require("./routes/paymentRoutes");
const userRoute = require("./routes/userRoutes")
const signInRoute = require("./routes/signInRoute")
const leadBoardRoutes = require("./routes/leadBoardRoute");

app.use(cors({
    origin: "http://localhost:5173"
}))

app.use(express.json());
app.use(express.static(
    path.join(__dirname, "../Frontend/dist")
));
app.use(express.json());
app.use("/expenses",userRoute);
app.use("/expenses",signInRoute);
app.use("/expenses", expenseRoutes);
app.use("/expenses/payments", paymentRoutes);
app.use("/expenses", leadBoardRoutes);

// React Router fallback last
app.get("/{*splat}", (req, res) => {
    res.sendFile(
        path.join(__dirname, "../Frontend/dist/index.html")
    );
});

sequelize.sync().then(()=>{
    app.listen(process.env.PORT,()=>{
    console.log("Server is running on localhost:3000")
})
})
 .catch((err)=>{
   console.log(err);
 })