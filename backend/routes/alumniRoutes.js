
const express = require("express");
const router = express.Router();

const Alumni = require("../models/Alumni");

// GET all alumni
router.get("/", async (req, res) => {
    try {

        const alumni = await Alumni.find()
            .select("NAME COMPANY Position")
            .lean();

        const formattedAlumni = alumni.map((person) => ({
            _id: person._id,
            name: person["NAME"],
            company: person["COMPANY"] || null,
            designation: person["Position"] || null,
            passingYear: 2020
        }));

        res.status(200).json({
            success: true,
            count: formattedAlumni.length,
            data: formattedAlumni
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Failed to fetch alumni",
            error: error.message
        });

    }
});

module.exports = router;
