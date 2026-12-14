
const mongoose = require("mongoose");

const alumniSchema = new mongoose.Schema(
  {
    // Official departmental information
    rollNo: {
      type: String,
      trim: true,
      unique: true,
      sparse: true
    },

    importKey: {
        type: String,
        unique: true,
        sparse: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      lowercase: true,
      trim: true,
      unique: true,
      sparse: true
    },

    contact: {
      type: String,
      trim: true,
      default: ""
    },

    batch: {
      type: Number,
      required: true,
      min: 1950,
      max: 2100
    },

    // Professional information
    company: {
      type: String,
      trim: true,
      default: ""
    },

    role: {
      type: String,
      trim: true,
      default: ""
    },

    industry: {
      type: String,
      trim: true,
      default: "Other"
    },

    degree: {
      type: String,
      enum: ["B.Tech", "M.Tech", "Ph.D.", "Other"],
      default: "B.Tech"
    },

    location: {
      type: String,
      trim: true,
      default: ""
    },

    // Profile information
    linkedin: {
      type: String,
      trim: true,
      default: ""
    },

    profileImage: {
      type: String,
      default: ""
    },

    bio: {
      type: String,
      maxlength: 2000,
      default: ""
    },

    skills: [{
      type: String,
      trim: true
    }],

    // Mentorship information
    mentorship: {
      type: Boolean,
      default: false
    },

    mentorAreas: [{
      type: String,
      trim: true
    }],

    // Featured alumni
    featured: {
      type: Boolean,
      default: false
    },

    // Admin approval system
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending"
    },

    registrationSource: {
      type: String,
      enum: ["self", "admin"],
      default: "self"
    },

    isActive: {
      type: Boolean,
      default: true
    },

    reviewedAt: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

// Directory filtering
alumniSchema.index({
  status: 1,
  isActive: 1,
  batch: -1
});



// Text search
alumniSchema.index({
  name: "text",
  company: "text",
  role: "text",
  industry: "text",
  skills: "text"
});

module.exports = mongoose.model("Alumni", alumniSchema);
