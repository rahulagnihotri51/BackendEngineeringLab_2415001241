const express = require("express");
const cookieParser = require("cookie-parser");
const sessionMiddleware = require("./config/sessionConfig");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(sessionMiddleware);

app.use("/", userRoutes);

app.listen(3000);