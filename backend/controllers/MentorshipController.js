
const MentorshipRequest = require("../models/MentorshipRequest");
const Alumni = require("../models/Alumni");
const mongoose = require("mongoose");

// ==========================================
// PUBLIC: SUBMIT MENTORSHIP REQUEST
// ==========================================

exports.createMentorshipRequest = async (req, res) => {
  try {
    const {
      studentName,
      email,
      programme,
      year,
      mentorshipType,
      topic,
      preferredMentor,
      preferredMentorName,
      groupSize,
      details
    } = req.body;

    if (
      !studentName ||
      !email ||
      !year ||
      !mentorshipType ||
      !topic
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields"
      });
    }

    if (
      !["Individual", "Group", "Masterclass"].includes(mentorshipType)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid mentorship type"
      });
    }

    if (
      mentorshipType !== "Individual" &&
      (!Number.isInteger(Number(groupSize)) || Number(groupSize) < 2)
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid group size of at least 2 is required"
      });
    }

    let mentorId = null;

    if (preferredMentor) {
      if (!mongoose.isValidObjectId(preferredMentor)) {
        return res.status(400).json({
          success: false,
          message: "Invalid preferred mentor ID"
        });
      }

      const mentor = await Alumni.findOne({
        _id: preferredMentor,
        status: "approved",
        isActive: true,
        mentorship: true
      });

      if (!mentor) {
        return res.status(404).json({
          success: false,
          message: "Selected mentor is unavailable"
        });
      }

      mentorId = mentor._id;
    }

    const request = await MentorshipRequest.create({
      studentName,
      email,
      programme,
      year,
      mentorshipType,
      topic,
      preferredMentor: mentorId,
      preferredMentorName: mentorId ? "" : preferredMentorName || "",
      groupSize: mentorshipType === "Individual"
        ? null
        : Number(groupSize),
      details,
      status: "pending"
    });

    res.status(201).json({
      success: true,
      message: "Mentorship request submitted successfully",
      data: {
        id: request._id,
        status: request.status
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================================
// ADMIN: GET ALL MENTORSHIP REQUESTS
// ==========================================

exports.getMentorshipRequests = async (req, res) => {
  try {
    const {
      status = "all",
      page = 1,
      limit = 20
    } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(100, Math.max(1, Number(limit) || 20));

    const filter = {};

    if (status !== "all") {
      if (![
        "pending",
        "reviewed",
        "matched",
        "completed",
        "rejected"
      ].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid request status"
        });
      }

      filter.status = status;
    }

    const [requests, total] = await Promise.all([
      MentorshipRequest.find(filter)
        .populate("preferredMentor", "name company role")
        .populate("assignedMentor", "name company role")
        .sort({ createdAt: -1 })
        .skip((currentPage - 1) * pageLimit)
        .limit(pageLimit),

      MentorshipRequest.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      data: requests,
      pagination: {
        total,
        page: currentPage,
        limit: pageLimit,
        totalPages: Math.ceil(total / pageLimit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================================
// ADMIN: UPDATE REQUEST STATUS
// ==========================================

exports.updateMentorshipStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid request ID"
      });
    }

    const allowedStatuses = [
      "pending",
      "reviewed",
      "matched",
      "completed",
      "rejected"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid mentorship status"
      });
    }

    const updates = { status };

    if (adminNotes !== undefined) {
      updates.adminNotes = adminNotes;
    }

    const request = await MentorshipRequest.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    )
      .populate("preferredMentor", "name company role")
      .populate("assignedMentor", "name company role");

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Mentorship request not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Mentorship request updated",
      data: request
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================================
// ADMIN: ASSIGN A MENTOR
// ==========================================

exports.assignMentor = async (req, res) => {
  try {
    const { id } = req.params;
    const { mentorId } = req.body;

    if (
      !mongoose.isValidObjectId(id) ||
      !mongoose.isValidObjectId(mentorId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid request or mentor ID"
      });
    }

    const mentor = await Alumni.findOne({
      _id: mentorId,
      status: "approved",
      isActive: true,
      mentorship: true
    });

    if (!mentor) {
      return res.status(404).json({
        success: false,
        message: "Approved mentor not found or unavailable"
      });
    }

    const request = await MentorshipRequest.findByIdAndUpdate(
      id,
      {
        $set: {
          assignedMentor: mentorId,
          status: "matched"
        }
      },
      { new: true, runValidators: true }
    )
      .populate("assignedMentor", "name company role");

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Mentorship request not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Mentor assigned successfully",
      data: request
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
