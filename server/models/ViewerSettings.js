
import mongoose from "mongoose";

const viewerSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "default",
      unique: true,
    },

    backgroundColor: {
      type: String,
      default: "#17181a",
      match: /^#[0-9A-Fa-f]{6}$/,
    },

    wireframe: {
      type: Boolean,
      default: false,
    },

    // Save the currently selected 3D model
    modelUrl: {
      type: String,
      default: "/models/DamagedHelmet.glb",
    },

    fileName: {
      type: String,
      default: "DamagedHelmet.glb",
    },
  },
  { timestamps: true }
);

const ViewerSettings = mongoose.model(
  "ViewerSettings",
  viewerSettingsSchema
);

export default ViewerSettings;
