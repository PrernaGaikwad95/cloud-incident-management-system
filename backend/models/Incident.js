const mongoose = require("mongoose");

/**
 * Incident schema for the Cloud Incident Management System.
 *
 * Fields:
 * - title:        Short summary of the incident (required, trimmed)
 * - description:  Detailed description of the incident (required, trimmed)
 * - severity:     How serious the incident is (Low | Medium | High | Critical)
 * - status:       Current state of the incident (Open | Investigating | Resolved)
 * - assignedTo:   Name of the person handling the incident (defaults to "Unassigned")
 * - resolutionNotes: Notes added when the incident is resolved (defaults to empty)
 *
 * timestamps: Mongoose automatically adds createdAt and updatedAt fields.
 */

const incidentSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    severity: {
      type: String,
      enum: ["Low", "Medium", "High", "Critical"],
      default: "Medium",
      trim: true,
    },
    status: {
      type: String,
      enum: ["Open", "Investigating", "Resolved"],
      default: "Open",
      trim: true,
    },
    assignedTo: {
      type: String,
      default: "Unassigned",
      trim: true,
    },
    resolutionNotes: {
      type: String,
      default: "",
      trim: true,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt automatically
  }
);

// Export the model so other files (e.g. controllers and routes) can use it.
module.exports = mongoose.model("Incident", incidentSchema);
