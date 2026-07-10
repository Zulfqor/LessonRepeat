const express = require('express');
const { default: mongoose } = require('mongoose');
const app = express();
let port = 3005
const Citizen = require("./models/Citizen");




app.use(express.json());

mongoose.connect("mongodb+srv://ex3ero_db_user:W0gKL8cQFm1rlH38@cluster0.9hiipv7.mongodb.net/")
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((err) => {
    console.log("Error connecting to MongoDB:", err);
})



app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

app.post("/citizens", async (req, res) => {
    try {
        const citizen = new Citizen(req.body);
        await citizen.save();

        res.status(201).json(citizen);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/citizens", async (req, res) => {
  try {
    const citizens = await Citizen.find();
    res.status(200).json(citizens);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});