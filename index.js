const express = require("express");
const app = express();
app.use(express.json());
require("dotenv").config();

app.listen(process.env.PORT, () => {
  console.log("Server is listening to port 3000");
});

app.get("/", (req, res) => {
  res.send("hello  bacchho mere ji");
});

const todo = require("./routes/todo");
app.use("/api/v1", todo);

const connect = require("./config/connect");
connect();
