
const mongoose = require("mongoose");

const alumniSchema = new mongoose.Schema({

    rollNo: {
        type: String,
        trim: true
    },

    name: {
        type: String,
        required: true,
        trim: true
    },

    company: {
        type: String,
        trim: true,
        default: null
    },

    designation: {
        type: String,
        trim: true,
        default: null
    },

    contact: {
        type: String,
        trim: true,
        default: null
    },

    email: {
        type: String,
        trim: true,
        lowercase: true,
        default: null
    },

    passingYear: {
        type: Number,
        required: true
    },

    isCurrentlyPlaced: {
        type: Boolean,
        default: false
    }

}, { timestamps: true });

const Alumni = mongoose.model(
    "Alumni",
    alumniSchema,
    "alumnidata"
);

module.exports = Alumni;
