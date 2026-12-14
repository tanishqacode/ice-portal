
const mongoose = require("mongoose");

const mentorshipRequestSchema = new mongoose.Schema(
  {
    // Student information
    studentName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },

    programme: {
      type: String,
      enum: ["B.Tech", "M.Tech", "Ph.D.", "Other"],
      default: "B.Tech"
    },

    year: {
      type: String,
      required: true,
      trim: true
    },

    // Mentorship format
    mentorshipType: {
      type: String,
      enum: ["Individual", "Group", "Masterclass"],
      required: true
    },

    // Requirements
    topic: {
      type: String,
      required: true,
      trim: true
    },

    // Selected alumni mentor
    preferredMentor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Alumni",
      default: null
    },

    // Temporary compatibility with the current
    // frontend text-input field.
    preferredMentorName: {
      type: String,
      trim: true,
      default: ""
    },

    groupSize: {
      type: Number,
      min: 2,
      default: null
    },

    details: {
      type: String,
      maxlength: 2000,
      default: ""
    },

    // Request management
    status: {
      type: String,
      enum: [
        "pending",
        "reviewed",
        "matched",
        "completed",
        "rejected"
      ],
      default: "pending"
    },

    // Mentor assigned by department admin
    assignedMentor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Alumni",
      default: null
    },

    adminNotes: {
      type: String,
      maxlength: 2000,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

// Efficient admin dashboard queries
mentorshipRequestSchema.index({
  status: 1,
  createdAt: -1
});

module.exports = mongoose.model(
  "MentorshipRequest",
  mentorshipRequestSchema
);
