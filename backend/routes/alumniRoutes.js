
const express = require("express");
const router = express.Router();

const {
  registerAlumni,
  getAllAlumni,
  getAlumniById,
  createAlumni,
  getAllRegistrations,
  approveAlumni,
  rejectAlumni,
  updateAlumni,
  deleteAlumni
} = require("../controllers/AlumniController");

// Public routes
router.post("/register", registerAlumni);
router.get("/", getAllAlumni);
router.get("/:id", getAlumniById);

// Administrative routes
// requireAdmin will be connected to real authentication next.
const requireAdmin = require("../middleware/requireAdmin");

router.post("/admin", requireAdmin, createAlumni);
router.get("/admin/registrations", requireAdmin, getAllRegistrations);
router.patch("/admin/:id/approve", requireAdmin, approveAlumni);
router.patch("/admin/:id/reject", requireAdmin, rejectAlumni);
router.put("/admin/:id", requireAdmin, updateAlumni);
router.delete("/admin/:id", requireAdmin, deleteAlumni);

module.exports = router;
