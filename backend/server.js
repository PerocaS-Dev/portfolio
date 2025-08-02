require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const projectRoutes = require("./routes/projectRoutes");


const app = express(); //express app

//middleware
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

//imported Project routes
app.use("/api/projects", projectRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    //listen for requests and start the server on the port
    const PORT = process.env.PORT;
    app.listen(PORT, () => {
      console.log("connected to db and listening on port", PORT);
    });
  })
  .catch((error) => {
    console.log(error);
  });

