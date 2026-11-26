require("dotenv").config();

const express=require("express");
const cors=require("cors");
const app=express();

const db_connect=require("./connect_db");
app.use(cors());
app.use(express.json());
app.use("/user", require("./routes/user"));
app.use("/product", require("./routes/product"));
app.use("/order", require("./routes/order"));
app.use("/contact", require("./routes/contact"));

const startServer = async () => {
    await db_connect();
    app.listen(5000, () => console.log("server is running"));
};

startServer().catch((error) => {
    console.error("Failed to start server:", error);
    process.exitCode = 1;
});