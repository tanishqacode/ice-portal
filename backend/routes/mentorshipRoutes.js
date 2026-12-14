
const express = require("express");
const router = express.Router();

const {
  createMentorshipRequest,
  getMentorshipRequests,
  updateMentorshipStatus,
  assignMentor
} = require("../controllers/MentorshipController");

const requireAdmin = require("../middleware/requireAdmin");

// Public: students submit requests
router.post("/", createMentorshipRequest);

// Admin: manage requests
router.get("/", requireAdmin, getMentorshipRequests);
router.patch("/:id/status", requireAdmin, updateMentorshipStatus);
router.patch("/:id/assign", requireAdmin, assignMentor);

module.exports = router;
