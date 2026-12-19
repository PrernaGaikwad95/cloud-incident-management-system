const express = require("express");
const router = express.Router();
const Incident = require("../models/Incident");

/**
 * @route   GET /api/incidents
 * @desc    Fetch all incidents, newest first (sorted by createdAt descending)
 * @access  Public
 */
router.get("/", async (req, res) => {
  try {
    // sort: -1 means descending (newest first)
    const incidents = await Incident.find().sort({ createdAt: -1 });
    res.json({ success: true, count: incidents.length, data: incidents });
  } catch (err) {
    console.error("GET /incidents error:", err);
    res.status(500).json({ success: false, message: "Server error while fetching incidents" });
  }
});

/**
 * @route   GET /api/incidents/:id
 * @desc    Fetch one incident by MongoDB ID
 * @access  Public
 */
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId format (24 hex chars)
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ success: false, message: "Invalid incident ID format" });
    }

    const incident = await Incident.findById(id);

    if (!incident) {
      return res.status(404).json({ success: false, message: "Incident not found" });
    }

    res.json({ success: true, data: incident });
  } catch (err) {
    console.error("GET /incidents/:id error:", err);
    res.status(500).json({ success: false, message: "Server error while fetching incident" });
  }
});

/**
 * @route   POST /api/incidents
 * @desc    Create a new incident
 * @access  Public
 */
router.post("/", async (req, res) => {
  try {
    const { title, description, severity, status, assignedTo, resolutionNotes } = req.body;

    // Validate required fields
    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: "Title is required" });
    }
    if (!description || !description.trim()) {
      return res.status(400).json({ success: false, message: "Description is required" });
    }

    // Create incident - Mongoose schema handles severity/status validation via enum
    const incident = await Incident.create({
      title: title.trim(),
      description: description.trim(),
      severity,
      status,
      assignedTo,
      resolutionNotes,
    });

    // 201 Created is the proper status for successful resource creation
    res.status(201).json({ success: true, data: incident });
  } catch (err) {
    // Mongoose validation errors (enum, required, etc.)
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    console.error("POST /incidents error:", err);
    res.status(500).json({ success: false, message: "Server error while creating incident" });
  }
});

/**
 * @route   PUT /api/incidents/:id
 * @desc    Update an existing incident by ID
 * @access  Public
 */
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId format
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ success: false, message: "Invalid incident ID format" });
    }

    const { title, description, severity, status, assignedTo, resolutionNotes } = req.body;

    // Validate required fields if provided
    if (title !== undefined && (!title || !title.trim())) {
      return res.status(400).json({ success: false, message: "Title cannot be empty" });
    }
    if (description !== undefined && (!description || !description.trim())) {
      return res.status(400).json({ success: false, message: "Description cannot be empty" });
    }

    // Build update object with only provided fields
    const updateData = {};
    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (severity !== undefined) updateData.severity = severity;
    if (status !== undefined) updateData.status = status;
    if (assignedTo !== undefined) updateData.assignedTo = assignedTo;
    if (resolutionNotes !== undefined) updateData.resolutionNotes = resolutionNotes;

    // new: true returns the updated document instead of the old one
    // runValidators: true ensures enum and other validations run on update
    const incident = await Incident.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!incident) {
      return res.status(404).json({ success: false, message: "Incident not found" });
    }

    res.json({ success: true, data: incident });
  } catch (err) {
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ success: false, message: messages.join(", ") });
    }
    console.error("PUT /incidents/:id error:", err);
    res.status(500).json({ success: false, message: "Server error while updating incident" });
  }
});

/**
 * @route   DELETE /api/incidents/:id
 * @desc    Delete an incident by ID
 * @access  Public
 */
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId format
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ success: false, message: "Invalid incident ID format" });
    }

    const incident = await Incident.findByIdAndDelete(id);

    if (!incident) {
      return res.status(404).json({ success: false, message: "Incident not found" });
    }

    res.json({ success: true, message: "Incident deleted successfully" });
  } catch (err) {
    console.error("DELETE /incidents/:id error:", err);
    res.status(500).json({ success: false, message: "Server error while deleting incident" });
  }
});

module.exports = router;