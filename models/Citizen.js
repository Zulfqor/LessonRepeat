const mongoose = require("mongoose");

const citizenSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    passportId: {
        type: String,
        required: true,
        unique: true
    }
});

module.exports = mongoose.model("Citizen", citizenSchema);