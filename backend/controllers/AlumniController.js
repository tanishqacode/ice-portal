
const Alumni = require("../models/Alumni");
const MentorshipRequest = require("../models/MentorshipRequest");
const mongoose = require("mongoose");

const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// ==========================================
// PUBLIC: SELF REGISTRATION
// ==========================================

exports.registerAlumni = async (req, res) => {
  try {
    const {
      rollNo,
      name,
      email,
      contact,
      batch,
      company,
      role,
      industry,
      degree,
      location,
      linkedin,
      bio,
      skills,
      mentorship,
      mentorAreas
    } = req.body;

    if (!name || !email || !batch || !degree) {
      return res.status(400).json({
        success: false,
        message: "Name, email, batch and degree are required"
      });
    }

    const alumni = await Alumni.create({
      rollNo,
      name,
      email,
      contact,
      batch,
      company,
      role,
      industry,
      degree,
      location,
      linkedin,
      bio,
      skills,
      mentorship,
      mentorAreas,

      // Never accept approval status from public input
      status: "pending",
      registrationSource: "self",
      isActive: true
    });

    res.status(201).json({
      success: true,
      message: "Registration submitted. Awaiting admin approval.",
      data: {
        id: alumni._id,
        name: alumni.name,
        status: alumni.status
      }
    });
  } catch (error) {
    const status = error.code === 11000 ? 409 : 400;

    res.status(status).json({
      success: false,
      message: error.code === 11000
        ? "An alumni record with this email or roll number already exists"
        : error.message
    });
  }
};


// ==========================================
// PUBLIC: GET APPROVED ALUMNI
// ==========================================


exports.getAllAlumni = async (req, res) => {
  try {
    const {
      search = "",
      batch,
      page = 1,
      limit = 12
    } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(100, Math.max(1, Number(limit) || 12));

    // Only approved and active alumni appear publicly
    const filter = {
      status: "approved",
      isActive: true,
      batch: { $gte: 2019, $lte: 2024 }
    };

    // Search by name or company
    if (search.trim()) {
      const regex = new RegExp(escapeRegex(search.trim()), "i");

      filter.$or = [
        { name: regex },
        { company: regex }
      ];
    }

    // Filter by graduation batch
    if (batch && batch !== "all") {
      const year = Number(batch);

      if (!Number.isInteger(year) || year < 2019 || year > 2024) {
        return res.status(400).json({
          success: false,
          message: "Invalid graduation batch. Select 2019–2024."
        });
      }

      filter.batch = year;
    }

    const [alumni, total, totalAlumni] = await Promise.all([
      Alumni.find(filter)
        .select("name batch company")
        .sort({ batch: -1, name: 1 })
        .skip((currentPage - 1) * pageLimit)
        .limit(pageLimit)
        .lean(),

      Alumni.countDocuments(filter),

      Alumni.countDocuments({
        status: "approved",
        isActive: true,
        batch: { $gte: 2019, $lte: 2024 }
      })
    ]);

    res.status(200).json({
      success: true,
      data: alumni,
      statistics: {
        totalAlumni
      },
      pagination: {
        total,
        page: currentPage,
        limit: pageLimit,
        totalPages: Math.ceil(total / pageLimit)
      }
    });

  } catch (error) {
    console.error("Get Alumni Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch alumni"
    });
  }
};


// ==========================================
// PUBLIC: GET SINGLE ALUMNI PROFILE
// ==========================================

exports.getAlumniById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid alumni ID"
      });
    }

    const alumni = await Alumni.findOne({
      _id: id,
      status: "approved",
      isActive: true
    }).select("-email -contact");

    if (!alumni) {
      return res.status(404).json({
        success: false,
        message: "Alumni profile not found"
      });
    }

    res.status(200).json({
      success: true,
      data: alumni
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================================
// ADMIN: CREATE ALUMNI
// ==========================================

exports.createAlumni = async (req, res) => {
  try {
    const {
      rollNo,
      name,
      email,
      contact,
      batch,
      company,
      role,
      industry,
      degree,
      location,
      linkedin,
      profileImage,
      bio,
      skills,
      mentorship,
      mentorAreas,
      featured
    } = req.body;

    if (!name || !batch || !degree) {
      return res.status(400).json({
        success: false,
        message: "Name, batch and degree are required"
      });
    }

    const alumni = await Alumni.create({
      rollNo,
      name,
      email,
      contact,
      batch,
      company,
      role,
      industry,
      degree,
      location,
      linkedin,
      profileImage,
      bio,
      skills,
      mentorship,
      mentorAreas,
      featured,

      status: "approved",
      registrationSource: "admin",
      isActive: true,
      reviewedAt: new Date()
    });

    res.status(201).json({
      success: true,
      message: "Alumni added successfully",
      data: alumni
    });
  } catch (error) {
    const status = error.code === 11000 ? 409 : 400;

    res.status(status).json({
      success: false,
      message: error.code === 11000
        ? "Duplicate roll number or email"
        : error.message
    });
  }
};


// ==========================================
// ADMIN: GET ALL REGISTRATIONS
// ==========================================

exports.getAllRegistrations = async (req, res) => {
  try {
    const { status = "pending", page = 1, limit = 20 } = req.query;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(100, Math.max(1, Number(limit) || 20));

    const filter = {};

    if (status !== "all") {
      if (!["pending", "approved", "rejected"].includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid registration status"
        });
      }

      filter.status = status;
    }

    const [registrations, total] = await Promise.all([
      Alumni.find(filter)
        .sort({ createdAt: -1 })
        .skip((currentPage - 1) * pageLimit)
        .limit(pageLimit),

      Alumni.countDocuments(filter)
    ]);

    res.status(200).json({
      success: true,
      data: registrations,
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
// ADMIN: APPROVE REGISTRATION
// ==========================================

exports.approveAlumni = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid alumni ID"
      });
    }

    const alumni = await Alumni.findByIdAndUpdate(
      id,
      {
        $set: {
          status: "approved",
          isActive: true,
          reviewedAt: new Date()
        }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!alumni) {
      return res.status(404).json({
        success: false,
        message: "Alumni not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Alumni approved successfully",
      data: alumni
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================================
// ADMIN: REJECT REGISTRATION
// ==========================================

exports.rejectAlumni = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid alumni ID"
      });
    }

    const alumni = await Alumni.findByIdAndUpdate(
      id,
      {
        $set: {
          status: "rejected",
          isActive: false,
          reviewedAt: new Date()
        }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!alumni) {
      return res.status(404).json({
        success: false,
        message: "Alumni not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Alumni registration rejected",
      data: alumni
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================================
// ADMIN: UPDATE ALUMNI
// ==========================================

exports.updateAlumni = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid alumni ID"
      });
    }

    const allowedFields = [
      "rollNo",
      "name",
      "email",
      "contact",
      "batch",
      "company",
      "role",
      "industry",
      "degree",
      "location",
      "linkedin",
      "profileImage",
      "bio",
      "skills",
      "mentorship",
      "mentorAreas",
      "featured",
      "isActive"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const alumni = await Alumni.findByIdAndUpdate(
      id,
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!alumni) {
      return res.status(404).json({
        success: false,
        message: "Alumni not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Alumni updated successfully",
      data: alumni
    });
  } catch (error) {
    const status = error.code === 11000 ? 409 : 400;

    res.status(status).json({
      success: false,
      message: error.code === 11000
        ? "Duplicate roll number or email"
        : error.message
    });
  }
};


// ==========================================
// ADMIN: DELETE ALUMNI
// ==========================================

exports.deleteAlumni = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid alumni ID"
      });
    }

    const alumni = await Alumni.findById(id);

    if (!alumni) {
      return res.status(404).json({
        success: false,
        message: "Alumni not found"
      });
    }

    const linkedRequests = await MentorshipRequest.countDocuments({
      $or: [
        { preferredMentor: id },
        { assignedMentor: id }
      ]
    });

    if (linkedRequests > 0) {
      return res.status(409).json({
        success: false,
        message: "This alumni has linked mentorship requests. Deactivate the profile instead of deleting it."
      });
    }

    await alumni.deleteOne();

    res.status(200).json({
      success: true,
      message: "Alumni deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
