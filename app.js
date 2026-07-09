const express = require("express");
const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

const bookRoutes = require("./routes/bookRoutes");
app.use("/", bookRoutes);

app.listen(3020, () => {
    console.log("Server Running...");
});